import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Certificate } from "@/lib/content";
import { ExternalLink, ImageFrame, textLink } from "../ui/Article";

/**
 * One certificate (home "Skills, certified" and /certificates use this). Open layout, no card:
 * a plain hairline heads each certificate, then from 1024px the framed image (the only box, at
 * most 400px) on the left and the text on the right; stacked below. Text: title, a three-line
 * preview of the description (issuer and date are on the details page only), then "View details" (full write-up on /certificates/<id>), "Verify credential"
 * when a public link exists.
 */
export default function CertificateCard({
  cert,
  index,
  headingLevel = "h3",
}: {
  cert: Certificate;
  index?: number;
  /** h2 on /certificates (directly under the page h1), h3 inside the home section. */
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  const titleId = `cert-${cert.id}`;
  const num = index !== undefined ? String(index + 1).padStart(2, "0") : null;
  const skills = cert.details?.skills?.slice(0, 4);

  return (
    <article aria-labelledby={titleId}>
      {/* Drafting index header: number · issuer, animated hairline, and issue date with end tick. */}
      <div className="mb-7 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">
        {num && <span className="font-semibold text-ink">{num}</span>}
        <span className="truncate">{cert.issuer}</span>
        <span aria-hidden className="draw-x h-px min-w-8 flex-1 bg-line-strong" />
        <time dateTime={cert.dateIso} className="hidden shrink-0 sm:inline">
          {cert.date}
        </time>
        <span aria-hidden className="h-2 w-px shrink-0 bg-ink" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[min(28%,310px)_minmax(0,1fr)] lg:items-start lg:gap-12">
        <ImageFrame
          src={cert.image}
          alt={cert.alt}
          aspect="aspect-[1.3]"
          fit="object-contain"
          label={cert.date}
          fig={num ? `Cert. ${num}` : "Cert."}
          sizes="(min-width: 1024px) 310px, 310px"
          className="w-full max-w-[310px] self-start"
        />

        <div className="relative flex min-w-0 flex-col pl-5 sm:pl-6">
          {/* Subtle left architectural hairline + top corner tick framing the certificate details */}
          <span aria-hidden className="pointer-events-none absolute bottom-1 left-0 top-1 w-px bg-line" />
          <span aria-hidden className="pointer-events-none absolute left-0 top-1 h-px w-3 bg-ink" />

          <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">
            <span className="text-ink">{cert.tag ?? "Completed"}</span>
            {cert.finalProject && (
              <>
                {" "}
                <span aria-hidden className="text-line-strong">/</span> Final project
              </>
            )}
          </p>

          <H id={titleId} className="mt-2.5 text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[1.75rem]">
            {cert.title}
          </H>
          {cert.description && (
            // Short preview only (3 lines); the full text is on /certificates/<id>.
            <p className="mt-3.5 line-clamp-3 max-w-[65ch] text-base leading-[1.7] text-muted sm:text-[1.0625rem]">
              {cert.description}
            </p>
          )}

          {skills && skills.length > 0 && (
            <p className="mt-4 font-mono text-xs text-muted">
              {skills.join(" / ")}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-line pt-3">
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
          </div>
        </div>
      </div>
    </article>
  );
}

/** A stacked list of certificates, one per row, each headed by a plain hairline. */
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
