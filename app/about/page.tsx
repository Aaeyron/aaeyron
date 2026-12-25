import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { aaronIntelligence, aboutCapabilities, aboutExploring, aboutFocus, aboutMe, aiWorkflow, contactLinks, profile, resumeUrl, type FocusItem } from "@/lib/content";
import aboutPhoto from "@/public/images/profile/about.jpg";
import HomeLink from "@/components/ui/HomeLink";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { Highlight, LabelRule, SectionHeader } from "@/components/ui/primitives";
import { ExternalLink, body, caption, textLink } from "@/components/ui/Article";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description: `More about ${profile.name}: a focus on generative AI and prompt engineering, and the AI tools behind the work.`,
};


/** Plain text links under the intro: résumé, then GitHub and LinkedIn from the shared contact links. */
const introLinks = [
  { label: "Résumé", href: resumeUrl },
  ...contactLinks.filter((link) => link.id === "github" || link.id === "linkedin"),
];

/** Titles down a vertical rail, each running into a connector line and a bracket with its text. */
function RailList({ items }: { items: FocusItem[] }) {
  return (
    <ol className="relative max-w-4xl">
      <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line-strong" />
      {items.map((item) => (
        <li key={item.title} className="relative grid gap-y-3 pb-10 pl-8 last:pb-0 md:grid-cols-[11.5rem_minmax(0,1fr)]" data-reveal>
          <span aria-hidden className="absolute left-0 top-1.5 size-[11px] border border-ink bg-page" />
          <h3 className={`${caption} flex items-center gap-3 pt-0.5 text-ink md:h-[1.1rem]`}>
            {item.title}
            <span aria-hidden className="hidden h-px flex-1 bg-line-strong md:block" />
          </h3>
          <div className="border-l border-line pl-5">
            <p className="text-[0.9375rem] leading-[1.65] text-muted">{item.text}</p>
            {item.source && (
              <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className={caption}>Source:</span>
                <a
                  href={item.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-[0.875rem] font-medium text-ink underline underline-offset-4 transition-colors duration-200 hover:text-accent-text focus-visible:text-accent-text"
                >
                  {item.source.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight
                    size={13}
                    aria-hidden
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * /about: more about me, mostly text. In the navbar, phone menu and footer, and linked from the home page's "05 About"
 * section. Open layout like the detail pages (no cards; the photo is the one framed
 * element), with line details: bold section headings with a rule, the same vertical rail (marker, connector line, bracket) for
 * Focus and the AI workflow. Laid out a little freely: the photo sits on the left
 * and stays in view beside the intro, and the rails keep each item beside its label.
 */
export default function About() {
  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <HomeLink />

      <SectionHeader as="h1" rule label="About" title={<>More about <Highlight>me</Highlight>.</>} />

      {/* Intro: the photo on the left (sticky from 1024px), my own words and what I can do on the right. */}
      <section aria-labelledby="intro-title" className="grid-12 gap-y-10" data-reveal>
        <div className="col-span-4 mx-auto w-[min(100%,320px)] sm:col-span-8 lg:col-span-4 lg:mx-0 lg:w-full">
          <div className="lg:sticky lg:top-28">
            <PhotoFrame
              src={aboutPhoto}
              alt={`Photo of ${profile.name}`}
              sizes="(min-width: 1024px) 30vw, 320px"
              position="object-center"
              label="Aaeyron"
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

          <div className="mt-6 flex flex-wrap items-center gap-x-8">
            {introLinks.map((link) => (
              <ExternalLink key={link.label} href={link.href}>
                {link.label}
              </ExternalLink>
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

      {/* 01 Focus: the same layout as "How I work with AI" below: a vertical rail with a square marker
          per area, the area's name running into a connector line, and its text in a bracket (left hairline). */}
      <section aria-labelledby="focus-title" className="mt-[var(--section-pad)]">
        <div data-reveal>
          <LabelRule as="h2" id="focus-title" size="lg" className="mb-4">
            Focus
          </LabelRule>
          <p className={`${body} mb-10 text-muted`}>
            What I spend most of my time learning and building with right now.
          </p>
        </div>
        <RailList items={aboutFocus} />
      </section>

      {/* Also exploring: what I'm learning next to software, in the same layout as Focus. */}
      <section aria-labelledby="exploring-title" className="mt-[var(--section-pad)]">
        <div data-reveal>
          <LabelRule as="h2" id="exploring-title" size="lg" className="mb-4">
            Also exploring
          </LabelRule>
          <p className={`${body} mb-10 text-muted`}>
            Right now I’m also learning about the systems that software runs on, from the cloud down to the cables.
          </p>
        </div>
        <RailList items={aboutExploring} />
      </section>

      {/* 02 How I work with AI: stages down a vertical rail. Each stage label runs into a short
          connector line that meets a bracket (left hairline) holding that stage's tools, so the tools sit
          right next to their stage. Kept to a readable width on large screens. */}
      <section aria-labelledby="workflow-title" className="mt-[var(--section-pad)]">
        <div data-reveal>
          <LabelRule as="h2" id="workflow-title" size="lg" className="mb-4">
            How I work with AI
          </LabelRule>
          <p className={`${body} mb-10 text-muted`}>
            The tools I use for each part of the work, from the first idea to shipping it.
          </p>
        </div>
        <ol className="relative max-w-4xl">
          {/* The rail: one hairline down the stage column. */}
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line-strong" />
          {aiWorkflow.map((group) => (
            <li key={group.stage} className="relative grid gap-y-3 pb-10 pl-8 last:pb-0 md:grid-cols-[11.5rem_minmax(0,1fr)]" data-reveal>
              {/* Stage marker: a small square on the rail. */}
              <span aria-hidden className="absolute left-0 top-1.5 size-[11px] border border-ink bg-page" />
              {/* Stage label, then a connector line to the bracket (from 768px). */}
              <h3 className={`${caption} flex items-center gap-3 pt-0.5 text-ink md:h-[1.1rem]`}>
                {group.stage}
                <span aria-hidden className="hidden h-px flex-1 bg-line-strong md:block" />
              </h3>
              <ul className="space-y-4 border-l border-line pl-5">
                {group.tools.map((tool) => (
                  <li key={tool.name} className="grid gap-x-4 gap-y-1 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
                    <p className="font-semibold text-ink">
                      <a
                        href={tool.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 text-ink underline underline-offset-4 transition-colors duration-200 hover:text-accent-text focus-visible:text-accent-text"
                      >
                        {tool.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                        <ArrowUpRight
                          size={13}
                          aria-hidden
                          className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </p>
                    <p className="text-[0.9375rem] leading-[1.65] text-muted">{tool.use}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        {/* My own workflow, published as agent skills: under a tick-ended rule, like "What I can do". */}
        <div className="mt-14 max-w-4xl" data-reveal>
          <div aria-hidden className="flex items-center">
            <span className="h-2 w-px bg-line-strong" />
            <span className="h-px flex-1 bg-line" />
          </div>
          <h3 className={`${caption} mt-4`}>My own workflow</h3>
          {/* The name is the link to the repo: always underlined, blue on hover or keyboard focus. */}
          <p className="mt-4 text-lg font-semibold">
            <a
              href={aaronIntelligence.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline underline-offset-4 transition-colors duration-200 hover:text-accent-text focus-visible:text-accent-text"
            >
              {aaronIntelligence.name}
              <span className="sr-only"> on GitHub (opens in a new tab)</span>
            </a>
          </p>
          <p className={`${body} mt-2 text-muted`}>{aaronIntelligence.text}</p>
        </div>
      </section>

      {/* Community: why I go to tech events and workshops. */}
      <section aria-labelledby="community-title" className="mt-[var(--section-pad)]" data-reveal>
        <LabelRule as="h2" id="community-title" size="lg" className="mb-4">
          Community and events
        </LabelRule>
        <p className={`${body} text-muted`}>
          I love going to tech events and workshops, often while hanging out with friends. It’s where I meet people,
          share ideas, find people to collaborate with and learn from what others know.
        </p>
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
