import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { aiCareerCopilot as product } from "@/lib/content";
import SectionRail from "../../components/ui/SectionRail";
import { Highlight, SectionHeader } from "../../components/ui/primitives";
import { body, Captioned, ExternalLink, KeyNumbers, NumberedSection, StackLine, textLink } from "../../components/ui/Article";

export const metadata: Metadata = {
  title: "AI Career Copilot",
  alternates: { canonical: `/experience/${product.slug}` },
  description:
    "Case study: AI Career Copilot, an LLM resume analyzer built by Aaron Seth Nagtalon during an AI/ML internship at Apno AI (Oct 2026). Security, prompt engineering, evaluation and features.",
};

/** "← Back to Experience": a text link to the internship section. */
function BackLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/experience#internship" className={`${textLink} ${className}`}>
      <ArrowLeft size={16} aria-hidden className="transition-transform duration-200 group-hover:-translate-x-0.5" />
      Back to Experience
    </Link>
  );
}

/**
 * Case study for AI Career Copilot (built during the Apno AI internship). Linked from the
 * internship on /experience; not in the nav, so the navbar keeps Experience active.
 * Open layout (no cards), same building blocks as the TactileLens page: header and links,
 * overview and starting point, key numbers, stack line, then numbered sections split by line
 * labels with the desktop section rail (≥1280px).
 */
export default function AiCareerCopilotPage() {
  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <div className="enter mb-[var(--section-header-gap)]">
        <BackLink />
      </div>

      <SectionHeader
        as="h1"
        rule
        index="01"
        label="Internship · Case study"
        title={
          <>
            <Highlight>{product.titleHighlight}</Highlight>
            {product.titleTail}
          </>
        }
      >
        <p className="font-mono text-xs">{product.tagline}</p>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <ExternalLink href={product.links.live}>View live</ExternalLink>
          <ExternalLink href={product.links.code}>View code</ExternalLink>
        </div>
      </SectionHeader>

      <div className="grid gap-10 lg:grid-cols-12" data-reveal>
        <Captioned label="Overview" className="lg:col-span-7">
          <p className="max-w-[65ch] text-lg leading-[1.7] text-ink sm:text-xl">{product.overview}</p>
        </Captioned>
        <Captioned label="Starting point" className="lg:col-span-4 lg:col-start-9">
          <p className={`text-muted ${body}`}>{product.startingPoint}</p>
        </Captioned>
      </div>

      <div className="mt-[var(--block-gap)]">
        <KeyNumbers stats={product.stats} />
      </div>

      <div className="mt-[var(--block-gap)]">
        <StackLine items={product.stack} />
      </div>

      <div className="relative mt-[var(--block-gap)]">
        <SectionRail sections={product.groups.map((g) => ({ id: g.id, label: g.title }))} />
        <div className="space-y-[var(--block-gap)]">
          {product.groups.map((g, i) => (
            <NumberedSection key={g.id} id={g.id} index={i + 1} title={g.title} items={g.items} />
          ))}
        </div>
      </div>

      <div className="mt-[var(--block-gap)] border-t border-line pt-6">
        <div className="space-y-1.5 text-sm leading-relaxed text-muted">
          {product.footnotes.map((f) => (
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
