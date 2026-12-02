import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { Certificate } from "@/lib/content";
import { CornerMarks } from "../ui/primitives";
import Link from "next/link";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One certificate (home "Skills, certified" and /certificates use this).
 *
 * From 1024px: two columns, image column (~35% of the card, at most 400px, so the framed image
 * is ~350px) left and details right, split by a hairline. Below 1024px (tablet and phone) they
 * stack: image on top, at most 420px wide and left-aligned with the text. The image is simply
 * shown: no link, no enlarge, no zoom.
 * - Image side: framed box (1px border, padding ring with a faint texture, corner marks) and a
 *   fixed 1.3:1 area with object-fit: contain, so nothing is cropped and all cards align.
 * - Details side: tag (COMPLETED by default), title, a mono meta line (issuer · issued date), a
 *   three-line preview of the description, then a "View details" link (full write-up on
 *   /certificates/<id>), the "Verify credential" link when a public one exists, and a
 *   "Final project" note when one was required.
 * Card (static; only the button and link react on hover): site shadow, corner marks, and an
 * index tab on the top border.
 */
export default function CertificateCard({
  cert,
  index,
  total,
  headingLevel = "h3",
}: {
  cert: Certificate;
  index: number;
  total: number;
  /** h2 on /certificates (directly under the page h1), h3 inside home / Experience sections. */
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const titleId = `cert-${cert.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className="card relative flex flex-col border border-line bg-bg lg:grid lg:grid-cols-[min(35%,400px)_minmax(0,1fr)]"
    >
      <CornerMarks />
      <span
        aria-hidden
        className="chip absolute -top-2.5 left-4 z-10 py-0 text-[0.65rem]"
      >
        <span className="text-ink">{pad(index + 1)}</span> / {pad(total)}
      </span>

      {/* ---------- Image side ---------- */}
      {/* Stacked (below 1024px) it uses the details side's padding, so the image's left edge lines
          up with the text; side by side it keeps the slightly tighter p-6. */}
      <div className="border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-6">
        <figure className="field-frame relative max-w-[420px] border border-line bg-bg p-2.5">
          <CornerMarks inset="-4px" />
          <span aria-hidden className="tex tex-lines" />
          <div className="relative aspect-[1.3] overflow-hidden border border-[var(--field-line)] bg-surface">
            <Image
              src={cert.image}
              alt={cert.alt}
              fill
              sizes="(min-width: 1024px) 360px, 400px"
              className="object-contain"
            />
          </div>
        </figure>
      </div>

      {/* ---------- Details side ---------- */}
      <div className="flex min-w-0 flex-col p-6 sm:p-8">
        <span className="inline-flex w-fit items-center gap-1.5 border border-line-strong bg-bg px-1.5 py-0.5 font-mono text-[0.65rem] uppercase leading-none tracking-[0.1em] text-muted">
          <Check size={11} aria-hidden />
          {cert.tag ?? "Completed"}
        </span>

        <H id={titleId} className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
          {cert.title}
        </H>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
          {cert.issuer} <span aria-hidden>·</span> Issued <time dateTime={cert.dateIso}>{cert.date}</time>
        </p>

        <span aria-hidden className="mt-5 block h-px bg-line" />

        {cert.description && (
          // Short preview only (3 lines); the full text is on /certificates/<id>.
          <p className="measure mt-5 line-clamp-3 text-[0.9375rem] leading-[1.65] text-ink">{cert.description}</p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
          <Link href={`/certificates/${cert.id}`} className="sharp group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink">
            View details
            <span className="sr-only"> for {cert.title}</span>
            <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          {cert.credentialUrl && (
            <ExternalLink href={cert.credentialUrl} label={cert.credentialLabel ?? "Verify credential"} context={cert.title} />
          )}
          {cert.finalProject && (
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
              <span aria-hidden className="size-1.5 bg-ink" />
              Final project
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

/** An external link on a certificate card or detail page ("Verify credential" and any extra links). */
export function ExternalLink({ href, label, context }: { href: string; label: string; context: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="sharp group/v inline-flex min-h-11 items-center gap-1.5 font-medium text-ink"
    >
      {label}
      <span className="sr-only"> for {context} (opens in a new tab)</span>
      <ArrowUpRight
        size={16}
        aria-hidden
        className="transition-transform duration-200 group-hover/v:-translate-y-0.5 group-hover/v:translate-x-0.5"
      />
    </a>
  );
}

/** A stacked list of certificate cards (one per row). */
export function CertificateList({ certs, headingLevel }: { certs: Certificate[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ol className="grid gap-8">
      {certs.map((cert, i) => (
        <li key={cert.id} data-reveal>
          <CertificateCard cert={cert} index={i} total={certs.length} headingLevel={headingLevel} />
        </li>
      ))}
    </ol>
  );
}
