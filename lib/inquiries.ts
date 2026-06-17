import "server-only";
import { Redis } from "@upstash/redis";
import type { SiteDraft } from "./draft-schema";

// Inquiry persistence + notification, with the same graceful-fallback pattern as
// the rest of the app: durable storage / email when keys are present, otherwise
// an in-memory list + console log so the flow works with no config.

export type InquiryBrief = {
  businessName?: string;
  industry?: string;
  description?: string;
  tone?: string;
};

export type StoredInquiry = {
  name: string;
  email: string;
  company: string | null;
  package: string | null;
  message: string | null;
  /** Designs the visitor picked (one or several). */
  templates: string[];
  /** First picked design — kept for convenience / back-compat. */
  template: string | null;
  /** The AI brief the visitor filled in (when they came from the builder). */
  brief: InquiryBrief | null;
  /** The AI-generated first draft they want us to build (when attached). */
  draft: SiteDraft | null;
  receivedAt: string;
};

const upstashConfigured = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
);

const redis = upstashConfigured
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    })
  : null;

// In-memory fallback (per server instance). Not durable — for dev only.
const memory: StoredInquiry[] = [];

const INQUIRY_LIST_KEY = "inquiries";

/** Persist the inquiry (Redis list when configured, else in-memory). */
export async function saveInquiry(inquiry: StoredInquiry): Promise<void> {
  if (redis) {
    await redis.lpush(INQUIRY_LIST_KEY, JSON.stringify(inquiry));
  } else {
    memory.unshift(inquiry);
  }
}

function summarize(inquiry: StoredInquiry): string {
  const rows: Array<[string, string | null]> = [
    ["Name", inquiry.name],
    ["Email", inquiry.email],
    ["Company", inquiry.company],
    ["Package", inquiry.package],
    ["Designs", inquiry.templates.length ? inquiry.templates.join(", ") : inquiry.template],
    ["Message", inquiry.message],
  ];
  const lines = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#888">${k}</td><td>${v}</td></tr>`)
    .join("");

  const draft = inquiry.draft
    ? `<h3 style="margin:16px 0 4px">Attached AI draft</h3>
       <p style="margin:0"><strong>${inquiry.draft.brand}</strong> — ${inquiry.draft.hero.headline}</p>
       <p style="margin:4px 0 0;color:#555">${inquiry.draft.hero.subheadline}</p>`
    : "";

  return `<table style="font:14px/1.5 system-ui">${lines}</table>${draft}`;
}

/**
 * Email the studio about a new inquiry via Resend's REST API (no SDK needed).
 * Returns { sent: false } when RESEND_API_KEY / INQUIRY_NOTIFY_EMAIL are unset.
 */
export async function notifyInquiry(
  inquiry: StoredInquiry,
): Promise<{ sent: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_NOTIFY_EMAIL;
  if (!apiKey || !to) return { sent: false };

  const from = process.env.INQUIRY_FROM_EMAIL ?? "Inquiries <onboarding@resend.dev>";
  const subjectName = inquiry.template ?? inquiry.package ?? "a project";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: inquiry.email,
      subject: `New inquiry: ${inquiry.name} — ${subjectName}`,
      html: summarize(inquiry),
    }),
  });

  return { sent: res.ok };
}
