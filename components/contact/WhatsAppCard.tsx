import { ArrowUpRight, MessageCircle } from "lucide-react";
import { profile } from "@/lib/content";
import { FrameBorderDraw, LabelRule } from "../ui/primitives";

/** "Chat with me directly": WhatsApp quick contact beside the form. Same plain rectangle as the form
 * (no corner marks, tags or shadow), with a geometric wipe + self-drawing border on entry. */
export default function WhatsAppCard() {
  return (
    <div className="contact-box-side relative min-w-0 border border-line-strong bg-bg p-5 sm:p-8">
      <FrameBorderDraw />
      <LabelRule as="h2" size="lg">
        Chat with me directly
      </LabelRule>
      <p className="mt-3 text-muted">Prefer a quick chat? Send me a message on WhatsApp.</p>

      <a
        href={profile.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Message me on WhatsApp at ${profile.whatsapp.display} (opens in a new tab)`}
        className="sharp group relative mt-8 flex min-h-12 items-center gap-4 border border-muted px-3.5 py-3 text-ink transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-ink"
      >
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100"
        />
        <MessageCircle size={20} aria-hidden className="shrink-0 transition-transform duration-200 group-hover:scale-110" />
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-tight">Message me on WhatsApp</span>
          <span className="mt-1 block text-sm text-muted">{profile.whatsapp.display}</span>
        </span>
        <ArrowUpRight
          size={18}
          aria-hidden
          className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </a>

      <p className="mt-5 text-[0.9375rem] leading-[1.7] text-muted">
        Good for quick questions, project ideas, and internship or collaboration talks. If I miss your message, I will
        reply as soon as I can.
      </p>
    </div>
  );
}
