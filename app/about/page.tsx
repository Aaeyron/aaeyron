import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutFocus, aboutMe, aiWorkflow, experience, profile } from "@/lib/content";
import aboutPhoto from "@/public/images/profile/about.jpg";
import HomeLink from "@/components/ui/HomeLink";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { Highlight, LabelRule, SectionHeader } from "@/components/ui/primitives";
import { body, caption, textLink } from "@/components/ui/Article";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description: `More about ${profile.name}: a focus on generative AI and prompt engineering, and the AI tools behind the work.`,
};

const pad = (n: number) => String(n).padStart(2, "0");

const internship = experience[0];
/** Quick facts under the intro, all from lib/content.ts. */
const facts = [
  { k: "Studying", v: "Information Technology, 4th year · Holy Cross of Davao College" },
  { k: "Internship", v: `${internship.role} · ${internship.company}, since ${internship.start.label}` },
  { k: "Based in", v: profile.location },
  { k: "Status", v: profile.status },
];

/** Running number for each tool across all stages (01, 02, …). */
const toolStart = aiWorkflow.map((_, gi) => aiWorkflow.slice(0, gi).reduce((n, g) => n + g.tools.length, 0));

/**
 * /about: more about me, mostly text. Linked from the home page's "05 About" section only (not in
 * the navbar or footer). Open layout like the detail pages (no cards; the photo is the one framed
 * element), with line details: line labels (number + rule), hairline column splits in Focus, and
 * a vertical rail with ticks for the AI workflow. Laid out a little freely: the photo sits lower
 * than the intro beside it, and the Focus columns step down.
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

      {/* Intro: my own words on the left, the photo on the right and set lower (from 1024px). */}
      <section aria-labelledby="intro-title" className="grid-12 gap-y-10" data-reveal>
        <div className="col-span-4 sm:col-span-8 lg:col-span-7">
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
          {/* Quick facts: a plain list split by hairlines. */}
          <dl className="mt-10 max-w-[65ch]">
            {facts.map((f) => (
              <div key={f.k} className="grid gap-x-6 gap-y-0.5 border-t border-line py-3 last:border-b sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className={caption}>{f.k}</dt>
                <dd className="text-[0.9375rem] text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="col-span-4 mx-auto w-[min(100%,320px)] sm:col-span-8 lg:col-span-4 lg:col-start-9 lg:mx-0 lg:mt-16 lg:w-full">
          <PhotoFrame
            src={aboutPhoto}
            alt={`Photo of ${profile.name}`}
            sizes="(min-width: 1024px) 30vw, 320px"
            position="object-center"
            label={profile.locationShort}
            fig="Fig. 02"
          />
        </div>
      </section>

      {/* 01 Focus: three columns split by hairlines from 768px, each stepping down a little. */}
      <section aria-labelledby="focus-title" className="mt-[var(--section-pad)]">
        <div data-reveal>
          <LabelRule as="h2" id="focus-title" index="01" className="mb-8 max-w-md">
            Focus
          </LabelRule>
        </div>
        <ol className="grid gap-y-8 md:grid-cols-3">
          {aboutFocus.map((f, i) => (
            <li
              key={f.title}
              data-reveal
              className={`border-t border-line pt-5 md:border-t-0 md:pt-0 ${i > 0 ? "md:border-l md:pl-6" : ""} ${
                i < aboutFocus.length - 1 ? "md:pr-6" : ""
              } ${["", "md:mt-8", "md:mt-16"][i] ?? ""}`}
            >
              <p className={caption}>{pad(i + 1)}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{f.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-[1.7] text-muted">{f.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 02 How I work with AI: stages down a vertical rail, a tick per tool, name then its use. */}
      <section aria-labelledby="workflow-title" className="mt-[var(--section-pad)]">
        <div data-reveal>
          <LabelRule as="h2" id="workflow-title" index="02" className="mb-4 max-w-md">
            How I work with AI
          </LabelRule>
          <p className={`${body} mb-10 text-muted`}>
            The tools I use for each part of the work, from the first idea to shipping it.
          </p>
        </div>
        <ol className="relative">
          {/* The rail: one hairline down the stage column. */}
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line-strong" />
          {aiWorkflow.map((group, gi) => (
            <li key={group.stage} className="relative grid gap-y-3 pb-10 pl-8 last:pb-0 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-x-10" data-reveal>
              {/* Stage marker: a small square on the rail. */}
              <span aria-hidden className="absolute left-0 top-1.5 size-[11px] border border-ink bg-page" />
              <h3 className={`${caption} pt-0.5 text-ink`}>{group.stage}</h3>
              <ul className="space-y-4">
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
