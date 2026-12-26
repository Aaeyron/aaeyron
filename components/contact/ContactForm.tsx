"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { profile } from "@/lib/content";
import { FrameBorderDraw, LabelRule } from "../ui/primitives";

const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1000;
const COOLDOWN_S = 30;
const ENDPOINT = "/api/contact";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const DEV = process.env.NODE_ENV === "development";

type Values = { firstName: string; lastName: string; email: string; phone: string; subject: string; message: string };
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMPTY: Values = { firstName: "", lastName: "", email: "", phone: "", subject: "", message: "" };
const REQUIRED: Field[] = ["firstName", "lastName", "email", "subject", "message"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name";
  if (!v.email.trim()) e.email = "Please enter your email";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email";
  if (!v.subject.trim()) e.subject = "Please enter a subject";
  const len = v.message.trim().length;
  if (!len) e.message = "Please write a message";
  else if (len < MESSAGE_MIN) e.message = `Please write at least ${MESSAGE_MIN} characters`;
  return e;
}

function FieldLabel({ htmlFor, optional, children }: { htmlFor: string; optional?: boolean; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-baseline gap-2 text-[0.9375rem] font-semibold text-ink">
      {children}
      {optional && <span className="text-sm font-normal text-muted">(optional)</span>}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-2 text-sm font-medium text-ink">
      <span aria-hidden className="size-1.5 shrink-0 bg-ink" />
      {message}
    </p>
  );
}

// Plain text with an arrow, the same as the site's other links ("Let's talk →"). While sending or
// cooling down (aria-disabled) it stays dimmed and the arrow is hidden.
const sendBtn =
  "group inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 font-medium text-ink aria-disabled:cursor-not-allowed aria-disabled:opacity-50";

/** "Send Me a Message" form for the Contact page. Sends through /api/contact. */
export default function ContactForm() {
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;

  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [cooldown, setCooldown] = useState(0);
  const honeypot = useRef<HTMLInputElement>(null);

  const errors = validate(values);
  const shown = (f: Field) => (touched[f] ? errors[f] : undefined);
  // The note shows during the cooldown only; typing again also hides it (see `set`).
  const showSent = status === "success" && cooldown > 0;
  const busy = status === "sending" || cooldown > 0;

  // Simple rate limit: no new send for 30s after a successful one.
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const set = (f: Field) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [f]: e.target.value }));
    if (status === "success") setStatus("idle"); // starting a new message hides the confirmation
  };
  const touch = (f: Field) => () => setTouched((t) => ({ ...t, [f]: true }));

  const finishSuccess = () => {
    setValues(EMPTY);
    setTouched({});
    setStatus("success");
    setCooldown(COOLDOWN_S);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;

    setTouched(Object.fromEntries(REQUIRED.map((f) => [f, true])));
    const firstInvalid = REQUIRED.find((f) => errors[f]);
    if (firstInvalid) {
      document.getElementById(id(firstInvalid))?.focus();
      return;
    }

    // Bots fill the hidden field: pretend it worked, send nothing.
    if (honeypot.current?.value) return finishSuccess();

    setStatus("sending");
    try {
      const payload = {
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        botcheck: "",
      };

      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean; fallback?: string } | null;

      if (res.ok && data?.success) {
        finishSuccess();
        return;
      }

      // If RESEND_API_KEY isn't configured yet, submit directly to Web3Forms from the browser.
      if (data?.fallback === "web3forms" && WEB3FORMS_KEY) {
        const w3Res = await fetch(WEB3FORMS_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `New message from aaeyron.tech: ${payload.subject}`,
            from_name: "aaeyron.tech contact form",
            replyto: payload.email,
            name: `${payload.firstName} ${payload.lastName}`,
            email: payload.email,
            phone: payload.phone || "Not given",
            topic: payload.subject,
            message: payload.message,
            botcheck: false,
          }),
        });
        const w3Data = (await w3Res.json().catch(() => null)) as { success?: boolean } | null;
        if (w3Res.ok && w3Data?.success) {
          finishSuccess();
          return;
        }
      }

      throw new Error(`Contact API responded ${res.status}`);
    } catch (err) {
      if (DEV) console.error("[contact] send failed:", err);
      setStatus("error"); // entered text is kept
    }
  };

  const describedBy = (...ids: (string | false | undefined)[]) => ids.filter(Boolean).join(" ") || undefined;

  /** A single-line text input with a bold label and an inline error. */
  const textField = (
    f: Field,
    label: string,
    props: { type?: string; inputMode?: "email" | "tel" | "text"; autoComplete?: string; placeholder: string; optional?: boolean },
  ) => (
    <div className="min-w-0">
      <FieldLabel htmlFor={id(f)} optional={props.optional}>
        {label}
      </FieldLabel>
      <input
        id={id(f)}
        type={props.type ?? "text"}
        inputMode={props.inputMode}
        autoComplete={props.autoComplete}
        placeholder={props.placeholder}
        maxLength={200}
        className="field"
        value={values[f]}
        onChange={set(f)}
        {...(props.optional
          ? {}
          : {
              onBlur: touch(f),
              "aria-required": true,
              "aria-invalid": !!shown(f),
              "aria-describedby": describedBy(shown(f) && id(`${f}-error`)),
            })}
      />
      {!props.optional && <FieldError id={id(`${f}-error`)} message={shown(f)} />}
    </div>
  );

  return (
    <div className="contact-box min-w-0">
      {/* One plain rectangle holds the whole form; a self-drawing border traces its perimeter on entry. */}
      <div className="contact-form relative border border-line-strong bg-bg p-5 sm:p-8">
        <FrameBorderDraw />
        <LabelRule as="h2" size="lg">
          Send a message
        </LabelRule>
        <p className="mt-3 text-muted">Fill out the form below and I’ll get back to you within 24 hours.</p>

        <form noValidate onSubmit={onSubmit} className="mt-8 grid gap-6">
          <div className="grid gap-6 sm:grid-cols-2">
            {textField("firstName", "First name", { autoComplete: "given-name", placeholder: "Your first name" })}
            {textField("lastName", "Last name", { autoComplete: "family-name", placeholder: "Your last name" })}
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {textField("email", "Email", { type: "email", inputMode: "email", autoComplete: "email", placeholder: "you@example.com" })}
            {textField("phone", "Phone", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "Your phone number", optional: true })}
          </div>
          {textField("subject", "Subject", { placeholder: "What is this about?" })}

          <div className="min-w-0">
            <FieldLabel htmlFor={id("message")}>Message</FieldLabel>
            <textarea
              id={id("message")}
              rows={5}
              maxLength={MESSAGE_MAX}
              placeholder="Tell me what you need and any details I should know."
              className="field"
              value={values.message}
              onChange={set("message")}
              onBlur={touch("message")}
              aria-required="true"
              aria-invalid={!!shown("message")}
              aria-describedby={describedBy(shown("message") && id("message-error"), id("message-count"))}
            />
            <div className="flex items-start justify-between gap-4">
              <FieldError id={id("message-error")} message={shown("message")} />
              <p id={id("message-count")} className="mt-2 ml-auto shrink-0 font-mono text-xs text-muted tabular-nums">
                {values.message.length}/{MESSAGE_MAX}
                <span className="sr-only"> characters</span>
              </p>
            </div>
          </div>

          {/* Honeypot: hidden from people and screen readers, filled in by bots. */}
          <div aria-hidden className="sr-only">
            <label htmlFor={id("botcheck")}>Leave this empty</label>
            <input ref={honeypot} id={id("botcheck")} type="text" name="botcheck" tabIndex={-1} autoComplete="off" />
          </div>

          {/* Send button, with the "sent" note beside it (stacked under 640px). aria-disabled
              (not disabled) during sending/cooldown, so keyboard focus stays on the button. */}
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <button type="submit" aria-disabled={busy} className={sendBtn}>
              {status === "sending" ? (
                "Sending..."
              ) : cooldown > 0 ? (
                `Please wait ${cooldown}s`
              ) : (
                <>
                  Send message
                  <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </>
              )}
            </button>

            {/* Always mounted so the note is announced when it appears. */}
            <div role="status" aria-live="polite" className="min-w-0">
              {showSent && (
                <p className="flex items-start gap-2 text-ink">
                  <Check size={18} aria-hidden className="mt-1 shrink-0" />
                  <span>Message sent. I will reply within 24 hours.</span>
                </p>
              )}
            </div>
          </div>
        </form>

        {/* Announces and shows a failed send. The email link is an optional manual fallback
            the visitor can choose; nothing ever opens their mail app automatically. */}
        <div role="status" aria-live="polite">
          {status === "error" && (
            <p className="mt-8 border-l-2 border-ink pl-4 text-sm">
              Couldn’t send your message. Please try again.{" "}
              <span className="text-muted">
                Or{" "}
                <a href={`mailto:${profile.email}`} className="link">
                  email me instead
                </a>{" "}
                at <span className="break-all">{profile.email}</span>.
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
