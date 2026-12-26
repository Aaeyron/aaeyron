import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { certifications } from "@/lib/content";
import { LabelRule, enterStyle } from "@/components/ui/primitives";
import {
  body,
  Captioned,
  ExternalLink,
  ImageFrame,
  KeyNumbers,
  NumberedSection,
  StackLine,
  textLink,
} from "@/components/ui/Article";

const findCert = (id: string) => certifications.find((c) => c.id === id);

/** One static page per certificate. */
export function generateStaticParams() {
  return certifications.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const cert = findCert((await params).id);
  if (!cert) return {};
  return {
    title: cert.title,
    alternates: { canonical: `/certificates/${cert.id}` },
    description: cert.description,
  };
}

/** "← Back to Certificates": a text link with an arrow. */
function BackLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/certificates" className={`${textLink} ${className}`}>
      <ArrowLeft size={16} aria-hidden className="transition-transform duration-200 group-hover:-translate-x-0.5" />
      Back to Certificates
    </Link>
  );
}

/**
 * /certificates/<id>: the full write-up for one certificate, opened from "View details".
 * Open layout (no cards), same building blocks as the project pages: header (line label, title,
 * issuer · date), the framed certificate image (the only box) beside the full description,
 * role and links, then key numbers, skills and numbered sections from `details`.
 * Not in the nav, so the navbar keeps Certificates active (isActivePath matches /certificates/*).
 */
export default async function CertificateDetail({ params }: { params: Promise<{ id: string }> }) {
  const cert = findCert((await params).id);
  if (!cert) notFound();

  const certIndex = certifications.findIndex((c) => c.id === cert.id);
  const links = [
    ...(cert.credentialUrl ? [{ label: cert.credentialLabel ?? "Verify credential", href: cert.credentialUrl }] : []),
    ...(cert.links ?? []),
  ];
  const details = cert.details;

  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <div className="enter mb-[var(--section-header-gap)]">
        <BackLink />
      </div>

      <div className="measure mb-[var(--section-header-gap)]">
        <div className="enter" style={enterStyle(0)}>
          <LabelRule className="mb-5">{cert.tag ?? "Completed"}</LabelRule>
        </div>
        <h1 className="h2 enter text-ink" style={enterStyle(1)}>
          {cert.title}
        </h1>
        <p className="enter mt-5 font-mono text-xs uppercase tracking-[0.08em] text-muted" style={enterStyle(2)}>
          {cert.issuer} <span aria-hidden>·</span> Issued <time dateTime={cert.dateIso}>{cert.date}</time>
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14" data-reveal>
        <ImageFrame
          src={cert.image}
          alt={cert.alt}
          aspect="aspect-[1.3]"
          fit="object-contain"
          label={cert.date}
          fig={`Cert. ${String(certIndex + 1).padStart(2, "0")}`}
          priority
          sizes="(min-width: 1024px) 640px, 100vw"
          className="self-start lg:col-span-7"
        />

        <div className="flex min-w-0 flex-col gap-8 lg:col-span-5">
          {cert.description && (
            <Captioned label="About">
              <p className={`text-ink ${body}`}>{cert.description}</p>
            </Captioned>
          )}
          {cert.role && (
            <Captioned label="My role">
              <p className={`font-medium text-ink ${body}`}>{cert.role}</p>
            </Captioned>
          )}
          {cert.finalProject && (
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
              <span aria-hidden className="size-1.5 bg-ink" />
              Final project
            </span>
          )}
          {links.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-line pt-3">
              {links.map((l) => (
                <ExternalLink key={l.href} href={l.href} context={cert.title}>
                  {l.label}
                </ExternalLink>
              ))}
            </div>
          )}
        </div>
      </div>

      {details?.stats && details.stats.length > 0 && (
        <div className="mt-[var(--block-gap)]">
          <KeyNumbers stats={details.stats} />
        </div>
      )}

      {details?.skills && details.skills.length > 0 && (
        <div className="mt-[var(--block-gap)]">
          <StackLine items={details.skills} title="Skills and tools" />
        </div>
      )}

      {details?.sections && details.sections.length > 0 && (
        <div className="mt-[var(--block-gap)] space-y-[var(--block-gap)]">
          {details.sections.map((g, i) => (
            <NumberedSection key={g.title} id={`section-${i + 1}`} index={i + 1} title={g.title} items={g.items} />
          ))}
        </div>
      )}

      <div className="mt-[var(--block-gap)] border-t border-line pt-6">
        <BackLink />
      </div>
    </div>
  );
}
