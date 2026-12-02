import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Certificate } from "@/lib/content";
import { LabelRule } from "../ui/primitives";
import { ExternalLink, ImageFrame, textLink } from "../ui/Article";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One certificate (home "Skills, certified" and /certificates use this). Open layout, no card:
 * a line label (number, tag and a rule) heads each certificate, then from 1024px the framed
 * image (the only box, at most 400px) on the left and the text on the right; stacked below.
 * Text: title, a mono meta line (issuer · issued date), a three-line preview of the
 * description, then "View details" (full write-up on /certificates/<id>), "Verify credential"
 * when a public link exists, and a "Final project" note when one was required.
 */
export default function CertificateCard({
  cert,
  index,
  headingLevel = "h3",
}: {
  cert: Certificate;
  index: number;
  /** h2 on /certificates (directly under the page h1), h3 inside the home section. */
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const titleId = `cert-${cert.id}`;

  return (
    <article aria-labelledby={titleId}>
      <LabelRule index={pad(index + 1)} className="mb-8">
        {cert.tag ?? "Completed"}
      </LabelRule>

      <div className="grid gap-8 lg:grid-cols-[min(36%,400px)_minmax(0,1fr)] lg:gap-14">
        <ImageFrame
          src={cert.image}
          alt={cert.alt}
          aspect="aspect-[1.3]"
          fit="object-contain"
          sizes="(min-width: 1024px) 380px, 420px"
          className="max-w-[420px] self-start"
        />

        <div className="flex min-w-0 flex-col">
          <H id={titleId} className="text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[1.75rem]">
            {cert.title}
          </H>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
            {cert.issuer} <span aria-hidden>·</span> Issued <time dateTime={cert.dateIso}>{cert.date}</time>
          </p>

          {cert.description && (
            // Short preview only (3 lines); the full text is on /certificates/<id>.
            <p className="mt-5 line-clamp-3 max-w-[65ch] text-base leading-[1.7] text-muted sm:text-[1.0625rem]">
              {cert.description}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link href={`/certificates/${cert.id}`} className={textLink}>
              View details
              <span className="sr-only"> for {cert.title}</span>
              <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            {cert.credentialUrl && (
              <ExternalLink href={cert.credentialUrl} context={cert.title}>
                {cert.credentialLabel ?? "Verify credential"}
              </ExternalLink>
            )}
            {cert.finalProject && (
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                <span aria-hidden className="size-1.5 bg-ink" />
                Final project
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/** A stacked list of certificates, one per row, each headed by its line label. */
export function CertificateList({ certs, headingLevel }: { certs: Certificate[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ol className="grid gap-[var(--block-gap)]">
      {certs.map((cert, i) => (
        <li key={cert.id} data-reveal>
          <CertificateCard cert={cert} index={i} headingLevel={headingLevel} />
        </li>
      ))}
    </ol>
  );
}
