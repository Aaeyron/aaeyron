import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { selectedProjects, tactileLens as study, type ProductBullet } from "@/lib/content";
import SectionRail from "../../components/ui/SectionRail";
import { CornerMarks, Highlight, Label, LabelRule, SectionHeader } from "../../components/ui/primitives";

const project = selectedProjects.find((p) => p.slug === study.slug)!;

export const metadata: Metadata = {
  title: "TactileLens",
  alternates: { canonical: `/projects/${study.slug}` },
  description:
    "TactileLens, Aaron Seth Nagtalon's capstone project: an Android app that turns printed English text and general-algebra math into UEB and Nemeth Braille, online or fully offline.",
};

const pad = (n: number) => String(n).padStart(2, "0");
const caption = "font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted";
/** Body copy: 15–16px, ~1.65 line-height, ~65ch lines. */
const body = "max-w-[65ch] text-[0.9375rem] leading-[1.65] sm:text-base";
const textLink = "group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink";

function Bullet({ item }: { item: ProductBullet }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 bg-ink" />
      <span>
        {typeof item === "string" ? (
          item
        ) : (
          <>
            <strong className="font-semibold text-ink">{item.lead}</strong> {item.text}
          </>
        )}
      </span>
    </li>
  );
}

/** "← Back to Projects": a text link with an arrow, like the certificate pages. */
function BackLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/projects" className={`${textLink} ${className}`}>
      <ArrowLeft size={16} aria-hidden className="transition-transform duration-200 group-hover:-translate-x-0.5" />
      Back to Projects
    </Link>
  );
}

/**
 * /projects/tactilelens: the capstone write-up, opened from "View details" on the project card.
 * Same building blocks as the AI Career Copilot case study: page header, framed cover image,
 * overview + goal, key numbers card, stack labels, and numbered section cards with the
 * desktop section rail (≥1280px). Content lives in lib/content.ts `tactileLens`.
 */
export default function TactileLensPage() {
  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <div className="enter mb-[var(--section-header-gap)]">
        <BackLink />
      </div>

      <SectionHeader
        as="h1"
        rule
        index="01"
        label="Projects · Capstone"
        title={
          <>
            <Highlight>Tactile</Highlight>Lens
          </>
        }
      >
        <p className="font-mono text-xs">{study.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-x-6">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className={textLink}>
              View live site
              <span className="sr-only"> (opens in a new tab)</span>
              <ArrowUpRight
                size={16}
                aria-hidden
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className={textLink}>
              View on GitHub
              <span className="sr-only"> (opens in a new tab)</span>
              <ArrowUpRight
                size={16}
                aria-hidden
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
        </div>
      </SectionHeader>

      {/* Cover image, framed like the certificate images. */}
      {project.image && (
        <figure className="field-frame card relative border border-line bg-bg p-2.5" data-reveal>
          <CornerMarks />
          <span aria-hidden className="tex tex-lines" />
          <div className="relative aspect-[16/10] overflow-hidden border border-[var(--field-line)] bg-surface">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </figure>
      )}

      {/* Overview + goal. */}
      <section aria-label="Overview" className="mt-[var(--block-gap)] grid gap-8 lg:grid-cols-12" data-reveal>
        <div className="lg:col-span-8">
          <p className={caption}>Overview</p>
          <p className="mt-3 max-w-[65ch] text-lg leading-[1.65] text-ink">{study.overview}</p>
          <div className="mt-8 border-l-2 border-line-strong pl-4">
            <p className={caption}>Goal</p>
            <p className={`mt-1.5 text-muted ${body}`}>{study.goal}</p>
          </div>
        </div>
      </section>

      {/* Key numbers. */}
      <section aria-labelledby="numbers-title" className="mt-[var(--block-gap)]" data-reveal>
        <h2 id="numbers-title" className={caption}>
          Key numbers
        </h2>
        <div className="card relative mt-4 border border-line bg-bg">
          <CornerMarks />
          <dl className="relative grid sm:grid-cols-3">
            {study.stats.map((s, n) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse justify-end gap-2 p-6 sm:p-8 ${
                  n > 0 ? "border-t border-line sm:border-l sm:border-t-0" : ""
                }`}
              >
                <dt className="text-[0.9375rem] leading-snug text-muted">{s.label}</dt>
                <dd className="text-4xl font-semibold leading-none tracking-[-0.03em] text-ink tabular-nums sm:text-5xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Stack. */}
      <section aria-labelledby="stack-title" className="mt-[var(--section-header-gap)]" data-reveal>
        <h2 id="stack-title" className={caption}>
          Stack
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {study.stack.map((t) => (
            <li key={t}>
              <Label plain wrap>
                {t}
              </Label>
            </li>
          ))}
        </ul>
      </section>

      <hr className="my-[var(--block-gap)] border-line" />

      {/* Numbered sections, with the desktop rail sticky in the left gutter. */}
      <div className="relative">
        <SectionRail sections={study.sections.map((g) => ({ id: g.id, label: g.title }))} />
        <div className="space-y-[var(--block-gap)]">
          {study.sections.map((g, i) => {
            const titleId = `${g.id}-title`;
            return (
              <section key={g.id} id={g.id} aria-labelledby={titleId} className="scroll-mt-28" data-reveal>
                <div className="card relative border border-line bg-bg p-6 sm:p-8">
                  <CornerMarks />
                  <div className="relative grid gap-6 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-4">
                      <LabelRule index={pad(i + 1)} className="max-w-56">
                        Section
                      </LabelRule>
                      <h2 id={titleId} className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink">
                        {g.title}
                      </h2>
                    </div>
                    <div className="lg:col-span-8">
                      {g.intro && <p className={`mb-4 text-ink ${body}`}>{g.intro}</p>}
                      <ul className={`space-y-3 text-muted ${body}`}>
                        {g.items.map((item, n) => (
                          <Bullet key={n} item={item} />
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Footer notes + the second back link. */}
      <div className="mt-[var(--block-gap)] border-t border-line pt-6">
        <div className="space-y-1.5 text-sm leading-relaxed text-muted">
          {study.footnotes.map((f) => (
            <p key={f} className="max-w-[70ch]">
              {f}
            </p>
          ))}
        </div>
        <BackLink className="mt-[var(--section-header-gap)]" />
      </div>
    </div>
  );
}
