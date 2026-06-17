// Receives "Use this design" / "Request this build" inquiries from the dialog.
// Validates, persists (Redis or in-memory), and emails the studio (Resend) when
// configured — all via lib/inquiries.ts, which falls back to a console log so the
// flow works with no keys.

import {
  saveInquiry,
  notifyInquiry,
  type InquiryBrief,
  type StoredInquiry,
} from "@/lib/inquiries";
import type { SiteDraft } from "@/lib/draft-schema";

type InquiryPayload = {
  name?: string;
  email?: string;
  company?: string;
  package?: string;
  message?: string;
  templates?: string[];
  template?: string;
  brief?: InquiryBrief;
  draft?: SiteDraft;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let data: InquiryPayload;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = data.name?.trim();
  const email = data.email?.trim();

  if (!name) {
    return Response.json({ error: "Name is required" }, { status: 422 });
  }
  if (!email || !EMAIL_RE.test(email)) {
    return Response.json({ error: "A valid email is required" }, { status: 422 });
  }

  const templateList = Array.isArray(data.templates)
    ? data.templates.map((t) => String(t).trim()).filter(Boolean)
    : [];

  const inquiry: StoredInquiry = {
    name,
    email,
    company: data.company?.trim() || null,
    package: data.package?.trim() || null,
    message: data.message?.trim() || null,
    templates: templateList,
    template: data.template?.trim() || templateList[0] || null,
    brief: data.brief ?? null,
    draft: data.draft ?? null,
    receivedAt: new Date().toISOString(),
  };

  // Persistence / email are best-effort: never fail the submission on their account.
  let emailed = false;
  try {
    await saveInquiry(inquiry);
    emailed = (await notifyInquiry(inquiry)).sent;
  } catch (err) {
    console.error("[inquiry] persistence/notify failed", err);
  }

  console.info("[inquiry] new submission", {
    ...inquiry,
    draft: inquiry.draft ? "(attached)" : null,
  });

  return Response.json({ ok: true, emailed }, { status: 201 });
}
