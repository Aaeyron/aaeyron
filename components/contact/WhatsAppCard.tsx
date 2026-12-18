import { ArrowUpRight, MessageCircle } from "lucide-react";
import { profile } from "@/lib/content";
import { LabelRule } from "../ui/primitives";

/** "Chat with me directly": WhatsApp quick contact beside the form, as one hairline row (no card).
 * From 1024px the top padding lines its heading up with the one inside the form. */
export default function WhatsAppCard() {
  return (
    <div data-reveal className="min-w-0 lg:pt-[33px]">
      <LabelRule as="h2" size="lg">
        Chat with me directly
      </LabelRule>
      <p className="mt-3 text-muted">Prefer a quick chat? Send me a message on WhatsApp.</p>

      <a
        href={profile.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Message me on WhatsApp at ${profile.whatsapp.display} (opens in a new tab)`}
        className="sharp group mt-8 flex min-h-12 items-center gap-4 border-y border-line-strong py-4 text-ink transition-[border-color] duration-200 hover:border-ink"
      >
        <MessageCircle size={20} aria-hidden className="shrink-0" />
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
