import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageSquareText, ScrollText, Sparkles } from "lucide-react";
import { aboutCapabilities, aboutFocus, aboutMe, aiWorkflow, profile } from "@/lib/content";
import aboutPhoto from "@/public/images/profile/about.jpg";
import HomeLink from "@/components/ui/HomeLink";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { CornerMarks, Highlight, LabelRule, SectionHeader } from "@/components/ui/primitives";
import { body, caption, textLink } from "@/components/ui/Article";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description: `More about ${profile.name}: a focus on generative AI and prompt engineering, and the AI tools behind the work.`,
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Focus icons, in the order of aboutFocus: Generative AI, Prompt engineering, Prompting. */
const focusIcons = [Sparkles, ScrollText, MessageSquareText];


/** Running number for each tool across all stages (01, 02, …). */
const toolStart = aiWorkflow.map((_, gi) => aiWorkflow.slice(0, gi).reduce((n, g) => n + g.tools.length, 0));

/**
 * /about: more about me, mostly text. Linked from the home page's "05 About" section only (not in
 * the navbar or footer). Open layout like the detail pages (no cards; the photo is the one framed
 * element), with line details: line labels (number + rule), three centred columns between tick-ended rules in Focus, and
 * a vertical rail with ticks for the AI workflow. Laid out a little freely: the photo sits on the left
 * and stays in view beside the intro, and Focus balances left and right across the full width.
 */
export default function About() {
  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <HomeLink />

      <SectionHeader as="h1" rule label="About" title={<>More about <Highlight>me</Highlight>.</>}>
        <p>
          {profile.role} in {profile.location}.
        </p>
      </SectionHeader>

      {/* Intro: the photo on the left (sticky from 1024px), my own words and what I can do on the right. */}
      <section aria-labelledby="intro-title" className="grid-12 gap-y-10" data-reveal>
        <div className="col-span-4 mx-auto w-[min(100%,320px)] sm:col-span-8 lg:col-span-4 lg:mx-0 lg:w-full">
          <div className="lg:sticky lg:top-28">
            <PhotoFrame
              src={aboutPhoto}
              alt={`Photo of ${profile.name}`}
              sizes="(min-width: 1024px) 30vw, 320px"
              position="object-center"
              label={profile.locationShort}
              fig="Fig. 02"
            />
          </div>
        </div>

        <div className="col-span-4 sm:col-span-8 lg:col-span-7 lg:col-start-6">
          <h2 id="intro-title" className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
            {aboutMe.heading}
          </h2>
          <div className="mt-6 space-y-5 border-l border-line pl-5 sm:pl-6">
            {aboutMe.paragraphs.map((p) => (
              <p key={p} className={`${body} text-ink`}>
                {p}
              </p>
            ))}
          </div>

          {/* What I can do: one paragraph, under a tick-ended rule. */}
          <div className="mt-12">
            <div aria-hidden className="flex items-center">
              <span className="h-2 w-px bg-line-strong" />
              <span className="h-px flex-1 bg-line" />
            </div>
            <h3 className={`${caption} mt-4`}>What I can do</h3>
            <p className={`${body} mt-4 text-ink`}>{aboutCapabilities}</p>
          </div>
        </div>
      </section>

      {/* 01 Focus: balanced across the full width. The header splits left (label and heading) and
          right (a short line, right-aligned from 768px). Below, a tick-ended band holds three centred
          columns split by hairlines, each led by an icon in a small framed square (no numbers). */}
      <section aria-labelledby="focus-title" className="mt-[var(--section-pad)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4" data-reveal>
          <div>
            <LabelRule as="h2" id="focus-title" index="01" className="max-w-xs">
              Focus
            </LabelRule>
            <p className="mt-6 text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-3xl">
              Where my attention <Highlight>goes</Highlight>.
            </p>
          </div>
          <p className={`${body} max-w-xs text-muted md:text-right`}>
            What I spend most of my time learning and building with right now.
          </p>
        </div>

        <div className="mt-10" data-reveal>
          {/* Top rule with tick ends, plus a tick above each column split (from 768px). */}
          <div aria-hidden className="relative flex items-center">
            <span className="h-2 w-px bg-line-strong" />
            <span className="h-px flex-1 bg-line" />
            <span className="h-2 w-px bg-line-strong" />
            <span className="absolute left-1/3 top-1/2 hidden h-2 w-px -translate-y-1/2 bg-line-strong md:block" />
            <span className="absolute left-2/3 top-1/2 hidden h-2 w-px -translate-y-1/2 bg-line-strong md:block" />
          </div>
          <ul className="grid md:grid-cols-3">
            {aboutFocus.map((f, i) => {
              const Icon = focusIcons[i] ?? Sparkles;
              return (
                <li
                  key={f.title}
                  className={`flex flex-col items-center px-2 py-10 text-center md:px-8 ${
                    i > 0 ? "border-t border-line md:border-l md:border-t-0" : ""
                  }`}
                >
                  <span className="relative grid size-12 place-items-center border border-line bg-bg">
                    <CornerMarks inset="-4px" />
                    <Icon size={20} strokeWidth={1.6} aria-hidden className="text-ink" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink">{f.title}</h3>
                  <span aria-hidden className="mt-3 h-px w-8 bg-line-strong" />
                  <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-muted">{f.text}</p>
                </li>
              );
            })}
          </ul>
          {/* Bottom rule, mirrored. */}
          <div aria-hidden className="flex items-center">
            <span className="h-2 w-px bg-line-strong" />
            <span className="h-px flex-1 bg-line" />
            <span className="h-2 w-px bg-line-strong" />
          </div>
        </div>
      </section>

      {/* 02 How I work with AI: stages down a vertical rail. Each stage label runs into a short
          connector line that meets a bracket (left hairline) holding that stage's tools, so the tools sit
          right next to their stage. Kept to a readable width on large screens. */}
      <section aria-labelledby="workflow-title" className="mt-[var(--section-pad)]">
        <div data-reveal>
          <LabelRule as="h2" id="workflow-title" index="02" className="mb-4 max-w-md">
            How I work with AI
          </LabelRule>
          <p className={`${body} mb-10 text-muted`}>
            The tools I use for each part of the work, from the first idea to shipping it.
          </p>
        </div>
        <ol className="relative max-w-4xl">
          {/* The rail: one hairline down the stage column. */}
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line-strong" />
          {aiWorkflow.map((group, gi) => (
            <li key={group.stage} className="relative grid gap-y-3 pb-10 pl-8 last:pb-0 md:grid-cols-[7.5rem_minmax(0,1fr)]" data-reveal>
              {/* Stage marker: a small square on the rail. */}
              <span aria-hidden className="absolute left-0 top-1.5 size-[11px] border border-ink bg-page" />
              {/* Stage label, then a connector line to the bracket (from 768px). */}
              <h3 className={`${caption} flex items-center gap-3 pt-0.5 text-ink md:h-[1.1rem]`}>
                {group.stage}
                <span aria-hidden className="hidden h-px flex-1 bg-line-strong md:block" />
              </h3>
              <ul className="space-y-4 border-l border-line pl-5">
                {group.tools.map((tool, ti) => (
                  <li key={tool.name} className="grid gap-x-4 gap-y-1 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
                    <p className="flex items-baseline gap-3">
                      <span aria-hidden className="font-mono text-[0.65rem] text-muted">{pad(toolStart[gi] + ti + 1)}</span>
                      <span className="font-semibold text-ink">{tool.name}</span>
                    </p>
                    <p className="text-[0.9375rem] leading-[1.65] text-muted">{tool.use}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Close: a tick-ended rule and a way to get in touch. */}
      <div className="mt-[var(--section-pad)]" data-reveal>
        <div aria-hidden className="flex items-center">
          <span className="h-2 w-px bg-line-strong" />
          <span className="h-px flex-1 bg-line" />
          <span className="h-2 w-px bg-line-strong" />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p className="text-lg font-medium text-ink">Want to work together, or just talk about AI?</p>
          <Link href="/contact" className={textLink}>
            Let’s talk
            <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
