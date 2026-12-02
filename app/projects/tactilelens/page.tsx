import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { selectedProjects, tactileLens as study } from "@/lib/content";
import SectionRail from "../../components/ui/SectionRail";
import { Highlight, SectionHeader } from "../../components/ui/primitives";
import { body, Captioned, ExternalLink, ImageFrame, KeyNumbers, NumberedSection, StackLine, textLink } from "../../components/ui/Article";

const project = selectedProjects.find((p) => p.slug === study.slug)!;

export const metadata: Metadata = {
  title: "TactileLens",
  alternates: { canonical: `/projects/${study.slug}` },
  description:
    "TactileLens, Aaron Seth Nagtalon's capstone project: an Android app that turns printed English text and general-algebra math into UEB and Nemeth Braille, online or fully offline.",
};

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
 * Open layout (no cards): page header and links, the framed cover image (the only box), overview
 * and goal, key numbers, stack line, then numbered sections split by line labels, with the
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
          {project.live && <ExternalLink href={project.live}>View live site</ExternalLink>}
          {project.repo && <ExternalLink href={project.repo}>View on GitHub</ExternalLink>}
        </div>
      </SectionHeader>

      {project.image && (
        <div data-reveal>
          <ImageFrame src={project.image.src} alt={project.image.alt} priority sizes="(min-width: 1280px) 1200px, 100vw" />
        </div>
      )}

      <div className="mt-[var(--block-gap)] grid gap-10 lg:grid-cols-12" data-reveal>
        <Captioned label="Overview" className="lg:col-span-7">
          <p className="max-w-[65ch] text-lg leading-[1.7] text-ink sm:text-xl">{study.overview}</p>
        </Captioned>
        <Captioned label="Goal" className="lg:col-span-4 lg:col-start-9">
          <p className={`text-muted ${body}`}>{study.goal}</p>
        </Captioned>
      </div>

      <div className="mt-[var(--block-gap)]">
        <KeyNumbers stats={study.stats} />
      </div>

      <div className="mt-[var(--block-gap)]">
        <StackLine items={study.stack} />
      </div>

      <div className="relative mt-[var(--block-gap)]">
        <SectionRail sections={study.sections.map((g) => ({ id: g.id, label: g.title }))} />
        <div className="space-y-[var(--block-gap)]">
          {study.sections.map((g, i) => (
            <NumberedSection key={g.id} id={g.id} index={i + 1} title={g.title} intro={g.intro} items={g.items} />
          ))}
        </div>
      </div>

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
