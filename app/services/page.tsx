import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile, services } from "@/lib/content";
import HomeLink from "@/components/ui/HomeLink";
import { CornerMarks, Highlight, SectionHeader } from "@/components/ui/primitives";
import { body, caption, textLink } from "@/components/ui/Article";

export const metadata: Metadata = {
  title: "Services",
  alternates: { canonical: "/services" },
  description: `What ${profile.name} can help with: AI and LLM features, full-stack web apps, document processing, mobile apps with AI, AI testing and planning, each backed by work on this site.`,
};

/**
 * /services: what I can help with (lib/content.ts `services`). Two columns of framed panels (corner
 * marks, like the Stack panels). Each panel: the service, one line on it, what it includes on a
 * short bracket list, and a "Proof" strip with links to the work on this site that backs it up.
 * Closes with the same tick-ended rule and contact line as About.
 */
export default function Services() {
  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <HomeLink />

      <SectionHeader as="h1" rule label="Services" title={<>What I can <Highlight>help</Highlight> with.</>}>
        <p>Each one is something I’ve already built, with the proof linked below it.</p>
      </SectionHeader>

      <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2">
        {services.map((s) => (
          <li key={s.title} className="relative flex flex-col border border-line bg-bg p-6 sm:p-8" data-reveal>
            <CornerMarks />
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">{s.title}</h2>
            <p className="mt-2 text-[0.9375rem] leading-[1.7] text-muted">{s.text}</p>

            <ul className="mt-5 space-y-2 border-l border-line">
              {s.includes.map((item) => (
                <li key={item} className="relative pl-5 text-[0.9375rem] leading-[1.6] text-ink">
                  <span aria-hidden className="absolute left-0 top-[0.8rem] h-px w-3 bg-line-strong" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Proof: the work on this site behind the service. */}
            <div className="mt-auto pt-7">
              <div className="flex items-center gap-3">
                <p className={caption}>Proof</p>
                <span aria-hidden className="h-px flex-1 bg-line" />
              </div>
              <ul className="mt-1">
                {s.proof.map((p) => (
                  <li key={p.label} className="border-b border-line last:border-b-0">
                    <Link href={p.href} className="group flex min-h-11 items-center justify-between gap-4 py-2">
                      <span className="min-w-0">
                        <span className="font-medium text-ink">{p.label}</span>
                        <span className="text-sm text-muted"> · {p.note}</span>
                      </span>
                      <ArrowRight
                        size={16}
                        aria-hidden
                        className="shrink-0 text-ink transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>

      <p className={`${body} mt-10 max-w-[65ch] text-muted`}>
        I’m a 4th-year IT student and an AI/ML intern, open to internships, collaborations and projects where these fit.
      </p>

      {/* Close: a tick-ended rule and a way to get in touch (same as About). */}
      <div className="mt-[var(--section-pad)]" data-reveal>
        <div aria-hidden className="flex items-center">
          <span className="h-2 w-px bg-line-strong" />
          <span className="h-px flex-1 bg-line" />
          <span className="h-2 w-px bg-line-strong" />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p className="text-lg font-medium text-ink">Have something in mind?</p>
          <Link href="/contact" className={textLink}>
            Let’s talk
            <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
