"use server";

import { headers } from "next/headers";

export type ContactField = "name" | "email" | "message";
export type ContactValues = { name: string; email: string; subject: string; message: string };
export type ContactState = {
  status: "idle" | "sent" | "invalid" | "rateLimited" | "failed" | "unconfigured";
  errors?: Partial<Record<ContactField, true>>;
  values?: ContactValues;
  /** Changes on every submission so the client can react to repeated results. */
  submittedAt?: number;
};

const MIN_FILL_TIME_MS = 3000;
const RATE_LIMIT = { max: 3, windowMs: 10 * 60 * 1000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort, per-instance rate limiting (no external store needed).
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(key: string, now: number) {
  const hits = (recentSubmissions.get(key) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  if (hits.length >= RATE_LIMIT.max) {
    recentSubmissions.set(key, hits);
    return true;
  }
  hits.push(now);
  recentSubmissions.set(key, hits);
  if (recentSubmissions.size > 5000) recentSubmissions.clear();
  return false;
}

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const read = (key: string, max: number) => String(formData.get(key) ?? "").trim().slice(0, max);
  const values: ContactValues = {
    name: read("name", 100),
    email: read("email", 200),
    subject: read("subject", 150),
    message: read("message", 5000),
  };
  const now = Date.now();

  // Anti-spam 1: honeypot field (invisible to humans). Pretend success to bots.
  if (read("website", 200)) return { status: "sent", submittedAt: now };

  // Anti-spam 2: time trap (form filled implausibly fast).
  const startedAt = Number(read("startedAt", 20));
  if (!Number.isFinite(startedAt) || startedAt <= 0) return { status: "failed", values, submittedAt: now };
  if (now - startedAt < MIN_FILL_TIME_MS) return { status: "sent", submittedAt: now };

  // Validation.
  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = true;
  if (!EMAIL_RE.test(values.email)) errors.email = true;
  if (values.message.length < 10) errors.message = true;
  if (Object.keys(errors).length) return { status: "invalid", errors, values, submittedAt: now };

  // Anti-spam 3: link stuffing.
  if ((values.message.match(/https?:\/\//gi) ?? []).length > 3) return { status: "sent", submittedAt: now };

  // Anti-spam 4: rate limiting by IP.
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (isRateLimited(ip, now)) return { status: "rateLimited", values, submittedAt: now };

  // Delivery via Resend (https://resend.com) when configured.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return { status: "unconfigured", values, submittedAt: now };

  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Isaac Balagizi <onboarding@resend.dev>";
  const subject = `[Portfolio] ${values.subject || `Message de ${values.name}`}`;
  const text = [
    `Nom : ${values.name}`,
    `E-mail : ${values.email}`,
    values.subject ? `Sujet : ${values.subject}` : null,
    "",
    values.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: values.email, subject, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact form: email provider returned", response.status);
      return { status: "failed", values, submittedAt: now };
    }
  } catch (error) {
    console.error("Contact form: email delivery failed", error);
    return { status: "failed", values, submittedAt: now };
  }

  return { status: "sent", submittedAt: now };
}
