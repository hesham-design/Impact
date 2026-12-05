import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { contactSchema } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";
import { enquiryTopics, site } from "@/content/site";

export const runtime = "nodejs";

const MIN_FILL_MS = 3000;
const fallback = site.contact.email ? ` You can also write to ${site.contact.email}.` : "";

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function isSameOrigin(origin: string | null, hosts: (string | null)[]) {
  if (!origin) return true; // non-browser clients; still subject to validation and rate limiting
  try {
    const o = new URL(origin).host;
    return hosts.some((host) => host?.split(",")[0].trim() === o);
  } catch {
    return false;
  }
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  return data.success === true;
}

export async function POST(request: Request) {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";

  // Reject posts from other websites: the browser's Origin must match the host the request arrived on.
  if (!isSameOrigin(h.get("origin"), [h.get("x-forwarded-host"), h.get("host")])) {
    return NextResponse.json({ error: "This request could not be accepted. Refresh the page and try again." }, { status: 403 });
  }

  if (!rateLimit(ip)) {
    return NextResponse.json({ error: `Too many enquiries have been sent from this connection. Try again in a few minutes.${fallback}` }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "The form data could not be read. Refresh the page and try again." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    // Spam signals are never reported back to the sender.
    if (fieldErrors.website || fieldErrors.startedAt) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: "Some details need attention. Check the highlighted fields.", fieldErrors }, { status: 422 });
  }

  const data = parsed.data;
  // Honeypot filled or form submitted implausibly fast: report success, send nothing.
  if (data.website || Date.now() - data.startedAt < MIN_FILL_MS) return NextResponse.json({ ok: true });

  if (!(await verifyTurnstile(data.turnstileToken, ip))) {
    return NextResponse.json({ error: "The security check did not complete. Try again." }, { status: 400 });
  }

  const topicLabel = enquiryTopics.find((t) => t.value === data.topic)?.label ?? data.topic;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Email delivery not configured. Enquiry received:", { ...data, topicLabel });
      return NextResponse.json({ ok: true, delivered: false });
    }
    console.error("[contact] RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is missing.");
    return NextResponse.json({ error: site.contact.email ? `Online enquiries are temporarily unavailable. Please write to ${site.contact.email}.` : "Online enquiries are temporarily unavailable. Please try again later." }, { status: 503 });
  }

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Position", data.position],
    ["Company", data.company],
    ["Email", data.email],
    ["Topic", topicLabel],
  ];
  const html = `<h2 style="font-family:Georgia,serif">New website enquiry</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p><strong>Message</strong></p><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${data.message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: data.email, subject: `Website enquiry: ${topicLabel} (${data.company})`, html, text }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: `Your enquiry could not be sent just now. Try again shortly.${fallback}` }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
