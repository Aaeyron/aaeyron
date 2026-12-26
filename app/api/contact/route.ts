import { NextResponse } from "next/server";
import { profile } from "@/lib/content";
import { buildContactEmail, sanitizeHeader } from "@/lib/contact-email";

const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Payload = {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
  botcheck?: unknown;
};

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/**
 * Serverless contact handler (runs on Vercel alongside the Next.js site — no separate backend).
 * - When RESEND_API_KEY is set: delivers the custom-designed HTML letter to Aaron's Gmail via Resend.
 * - Fallback when RESEND_API_KEY is unset: uses NEXT_PUBLIC_WEB3FORMS_KEY so the live form stays working.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Payload | null;
  if (!body || typeof body !== "object") {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot filled by bots: pretend success and send nothing.
  if (body.botcheck) {
    return NextResponse.json({ success: true });
  }

  const firstName = str(body.firstName);
  const lastName = str(body.lastName);
  const email = str(body.email);
  const phone = str(body.phone);
  const subject = str(body.subject);
  const message = str(body.message, MESSAGE_MAX);

  if (!firstName || !lastName || !EMAIL_RE.test(email) || !subject || message.length < MESSAGE_MIN) {
    return NextResponse.json({ success: false, error: "Please check your form details." }, { status: 400 });
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const mail = buildContactEmail({ firstName, lastName, email, phone, subject, message });
    const from = process.env.RESEND_FROM || "aaeyron.tech <onboarding@resend.dev>";

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [profile.email],
        reply_to: sanitizeHeader(email),
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("[contact] Resend failed:", res.status, errText);
      return NextResponse.json({ success: false, error: "Failed to deliver email." }, { status: 502 });
    }

    return NextResponse.json({ success: true, provider: "resend" });
  }

  // No RESEND_API_KEY yet: tell the browser to fall back to Web3Forms directly (Web3Forms free tier
  // blocks server-side requests via Cloudflare, so the fallback must run in the browser).
  if (process.env.NEXT_PUBLIC_WEB3FORMS_KEY) {
    return NextResponse.json({ success: false, fallback: "web3forms" }, { status: 200 });
  }

  console.warn("[contact] Neither RESEND_API_KEY nor NEXT_PUBLIC_WEB3FORMS_KEY is configured.");
  return NextResponse.json({ success: false, error: "Email service is not configured." }, { status: 503 });
}
