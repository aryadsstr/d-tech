import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Batas sederhana per IP (in-memory, cukup untuk satu container): 5 pesan / 10 menit.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function fail(error: string, status: number) {
  return NextResponse.json({ success: false, error }, { status });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  // Honeypot terisi → bot. Pura-pura berhasil.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || name.length > 100) return fail("Please enter your name.", 422);
  if (!EMAIL_RE.test(email) || email.length > 200) return fail("Please enter a valid email address.", 422);
  if (message.length < 10 || message.length > 5000) return fail("Message must be 10–5000 characters.", 422);

  const ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown").trim();
  if (rateLimited(ip)) return fail("Too many messages. Please try again later.", 429);

  const { RESEND_API_KEY, CONTACT_SENDER, CONTACT_RECEIVER } = process.env;
  if (!RESEND_API_KEY || !CONTACT_SENDER || !CONTACT_RECEIVER) {
    console.error("[contact] RESEND_API_KEY / CONTACT_SENDER / CONTACT_RECEIVER belum diisi");
    return fail("Contact form is temporarily unavailable.", 503);
  }

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: CONTACT_SENDER,
    to: CONTACT_RECEIVER,
    replyTo: email,
    subject: `[d-tech.works] New message from ${name.replace(/[\r\n]+/g, " ")}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    html: `
      <h2>New contact message</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
    `,
  });

  if (error) {
    console.error("[contact] resend error", error);
    return fail("Couldn't send your message. Please try again.", 502);
  }

  return NextResponse.json({ success: true });
}
