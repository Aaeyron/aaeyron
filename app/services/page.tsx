import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { profile, services } from "@/lib/content";
import HomeLink from "@/components/ui/HomeLink";
import { Highlight, LabelRule, SectionHeader } from "@/components/ui/primitives";
import { body, textLink } from "@/components/ui/Article";

export const metadata: Metadata = {
  title: "Services",
  alternates: { canonical: "/services" },
  description: `What ${profile.name} can help with: AI and LLM features, full-stack web apps, frontend and backend development, UI/UX design, document processing, mobile apps with AI, AI testing, planning, capstone and thesis support, demo videos, graphic design, Excel and IT support.`,
};

const slug = (t: string) => t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/**
 * /services: what I can help with (lib/content.ts `services`). Open layout, no cards, same line
 * details as About:
 * - intro: a short line on the left, and a jump list of every service on the right.
 * - each service: a hairline row; the title and one line on the left, "What's included" with a
 *   bold label + rule and hairline-split items on the right (from 1024px; stacked below).
 * - close: the status line, then the tick-ended rule and contact line used on About.
 */
export default function Services() {
  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <HomeLink />

      <SectionHeader as="h1" rule label="Services" title={<>What I can <Highlight>help</Highlight> with.</>} />

      {/* Intro + jump list */}
      <div className="grid-12 gap-y-8" data-reveal>
        <p className={`${body} col-span-4 text-ink sm:col-span-8 lg:col-span-5`}>
          From planning and building a system to testing, documenting and presenting it, plus capstone support, design,
          spreadsheets and everyday tech support.
        </p>
        <nav aria-label="Services on this page" className="col-span-4 sm:col-span-8 lg:col-span-6 lg:col-start-7">
          <LabelRule className="mb-2">On this page</LabelRule>
          <ul className="grid sm:grid-cols-2 sm:gap-x-8">
            {services.map((s) => (
              <li key={s.title} className="border-b border-line">
                <a href={`#${slug(s.title)}`} className="group flex min-h-11 items-center justify-between gap-3 py-2 text-[0.9375rem] text-ink">
                  {s.title}
                  <ArrowDown size={14} aria-hidden className="shrink-0 text-muted transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* The services */}
      <div className="mt-[var(--section-pad)] border-b border-line">
        {services.map((s) => (
          <section
            key={s.title}
            id={slug(s.title)}
            aria-labelledby={`${slug(s.title)}-title`}
            className="grid-12 scroll-mt-28 gap-y-6 border-t border-line py-10 sm:py-12"
            data-reveal
          >
            <div className="col-span-4 sm:col-span-8 lg:col-span-5">
              <h2 id={`${slug(s.title)}-title`} className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                {s.title}
              </h2>
              <p className="mt-3 max-w-[40ch] text-[0.9375rem] leading-[1.7] text-muted">{s.text}</p>
            </div>
            <div className="col-span-4 sm:col-span-8 lg:col-span-6 lg:col-start-7">
              <LabelRule as="h3" className="mb-1">What’s included</LabelRule>
              <ul>
                {s.includes.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-line py-3 text-[0.9375rem] leading-[1.6] text-ink last:border-b-0">
                    <span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-line-strong" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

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
