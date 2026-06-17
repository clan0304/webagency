import Anthropic from "@anthropic-ai/sdk";
import {
  SITE_DRAFT_SCHEMA,
  mockDraft,
  type DraftBrief,
  type SiteDraft,
} from "@/lib/draft-schema";
import { templates } from "@/lib/templates";
import { resolveUser } from "@/lib/auth";
import { consumeDraftQuota } from "@/lib/usage";

// Generates an AI website-draft (structured JSON) from a short business brief.
// Uses Claude Sonnet 4.6 with structured outputs + prompt caching; falls back
// to a deterministic mock when ANTHROPIC_API_KEY is absent or the call fails,
// so the flow stays fully demoable offline.

const MODEL = "claude-sonnet-4-6";

export async function POST(request: Request) {
  let body: Partial<DraftBrief & { slug: string }>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  // 1) Require a signed-in user (when Clerk is configured).
  const { configured, userId } = await resolveUser();
  if (configured && !userId) {
    return Response.json(
      { error: "Please sign in to generate a draft.", code: "unauthorized" },
      { status: 401 },
    );
  }
  const uid = userId ?? "dev-user";

  const businessName = body.businessName?.trim();
  if (!businessName) {
    return Response.json({ error: "businessName is required" }, { status: 422 });
  }

  // 2) Count this generation against the account's lifetime free quota.
  const quota = await consumeDraftQuota(uid);
  if (!quota.allowed) {
    return Response.json(
      {
        error: `You've used all ${quota.limit} free AI drafts. Request a build to continue.`,
        code: "quota_exceeded",
        usage: { used: quota.used, remaining: 0, limit: quota.limit },
      },
      { status: 429 },
    );
  }

  const template = templates.find((t) => t.slug === body.slug);
  const brief: DraftBrief = {
    businessName,
    industry: body.industry?.trim() || template?.category || "business",
    description: body.description?.trim() || "",
    tone: body.tone?.trim() || "modern and confident",
  };

  const usage = {
    used: quota.used,
    remaining: quota.remaining,
    limit: quota.limit,
  };

  // No key (e.g. this dev sandbox) → deterministic mock. Zero cost, full flow.
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ draft: mockDraft(brief), source: "mock", usage });
  }

  // Stable instruction block — cached across requests (volatile brief goes in
  // the user turn so it doesn't invalidate the cached prefix).
  const system = `You are a senior brand copywriter and web strategist for a studio that turns templates into launch-ready websites.
Given a short business brief, write the copy for a single marketing landing page that fits the chosen template style.
Rules:
- Match the requested tone exactly.
- Headlines: punchy, <= 9 words, no period.
- Subheadlines and feature descriptions: 1-2 sentences, concrete and benefit-led, no buzzword soup.
- Use the real business name; never invent fake metrics in stats beyond reasonable placeholders.
- Produce 4 features and 4 stats.
- Return only the structured object requested.`;

  const userBrief = `Template style: ${template?.name ?? "general"} (${template?.category ?? "business"} category).
Business name: ${brief.businessName}
Industry: ${brief.industry}
Description: ${brief.description || "(none provided — infer from name + industry)"}
Tone: ${brief.tone}`;

  try {
    const client = new Anthropic();
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 3000,
      system: [
        { type: "text", text: system, cache_control: { type: "ephemeral" } },
      ],
      output_config: {
        format: { type: "json_schema", schema: SITE_DRAFT_SCHEMA },
      },
      messages: [{ role: "user", content: userBrief }],
    });

    const text = response.content.find((b) => b.type === "text");
    if (!text || text.type !== "text") {
      throw new Error("No text content in model response");
    }
    const draft = JSON.parse(text.text) as SiteDraft;
    return Response.json({ draft, source: "claude", usage });
  } catch (err) {
    // Never hard-fail the UX — fall back to the mock and surface a note.
    return Response.json({
      draft: mockDraft(brief),
      source: "mock_fallback",
      usage,
      note: err instanceof Error ? err.message : "generation failed",
    });
  }
}
