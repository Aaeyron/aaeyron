import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { certifications, type ProductBullet } from "@/lib/content";
import Link from "next/link";
import { ExternalLink } from "../../components/certificates/CertificateCard";
import { CornerMarks, Label, LabelRule, enterStyle } from "../../components/ui/primitives";

const caption = "font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted";

const pad = (n: number) => String(n).padStart(2, "0");
const body = "max-w-[65ch] text-[0.9375rem] leading-[1.65] sm:text-base";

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

/** "← Back to Certificates": a normal link, so new tab / middle click work. */
function BackLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/certificates" className={`sharp group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink ${className}`}>
      <ArrowLeft size={16} aria-hidden className="transition-transform duration-200 group-hover:-translate-x-0.5" />
      Back to Certificates
    </Link>
  );
}

/**
 * /certificates/<id>: the full write-up for one certificate, opened from "View details" on its
 * card. Back link at the top and bottom; one card with the larger framed image on the left (from
 * 1024px) and the full description, role and links on the right. Below it, the optional
 * `details` from lib/content.ts: key numbers, skills, and numbered sections (same styles as the
 * AI Career Copilot case study). Not in the nav, so the navbar
 * keeps Certificates active (isActivePath matches /certificates/*).
 */
export default async function CertificateDetail({ params }: { params: Promise<{ id: string }> }) {
  const cert = findCert((await params).id);
  if (!cert) notFound();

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
          <LabelRule className="mb-5">Certificate</LabelRule>
        </div>
        <h1 className="h2 enter text-ink" style={enterStyle(1)}>
          {cert.title}
        </h1>
        <p className="enter mt-5 font-mono text-xs uppercase tracking-[0.08em] text-muted" style={enterStyle(2)}>
          {cert.issuer} <span aria-hidden>·</span> Issued <time dateTime={cert.dateIso}>{cert.date}</time>
        </p>
      </div>

      <article
        aria-label={cert.title}
        className="card relative flex flex-col border border-line bg-bg lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
        data-reveal
      >
        <CornerMarks />

        {/* ---------- Image side ---------- */}
        <div className="border-b border-line p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <figure className="field-frame relative border border-line bg-bg p-2.5">
            <CornerMarks inset="-4px" />
            <span aria-hidden className="tex tex-lines" />
            <div className="relative aspect-[1.3] overflow-hidden border border-[var(--field-line)] bg-surface">
              <Image
                src={cert.image}
                alt={cert.alt}
                fill
                priority
                sizes="(min-width: 1024px) 680px, 100vw"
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

          {cert.description && (
            <>
              <h2 className={`mt-6 ${caption}`}>About</h2>
              <p className="mt-3 max-w-[65ch] text-[0.9375rem] leading-[1.65] text-ink sm:text-base">{cert.description}</p>
            </>
          )}

          {cert.role && (
            <>
              <h2 className={`mt-6 ${caption}`}>My role</h2>
              <p className="mt-3 text-[0.9375rem] leading-[1.65] text-ink">{cert.role}</p>
            </>
          )}

          {cert.finalProject && (
            <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
              <span aria-hidden className="size-1.5 bg-ink" />
              Final project
            </span>
          )}

          {links.length > 0 && (
            <>
              <span aria-hidden className="mt-6 block h-px bg-line" />
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-3">
                {links.map((l) => (
                  <ExternalLink key={l.href} href={l.href} label={l.label} context={cert.title} />
                ))}
              </div>
            </>
          )}
        </div>
      </article>

      {details?.stats && details.stats.length > 0 && (
        <section aria-labelledby="numbers-title" className="mt-[var(--block-gap)]" data-reveal>
          <h2 id="numbers-title" className={caption}>
            Key numbers
          </h2>
          <div className="card relative mt-4 border border-line bg-bg">
            <CornerMarks />
            <dl className={`relative grid ${details.stats.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {details.stats.map((s, n) => (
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
      )}

      {details?.skills && details.skills.length > 0 && (
        <section aria-labelledby="skills-title" className="mt-[var(--section-header-gap)]" data-reveal>
          <h2 id="skills-title" className={caption}>
            Skills and tools
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {details.skills.map((t) => (
              <li key={t}>
                <Label plain wrap>
                  {t}
                </Label>
              </li>
            ))}
          </ul>
        </section>
      )}

      {details?.sections && details.sections.length > 0 && (
        <div className="mt-[var(--block-gap)] space-y-[var(--block-gap)]">
          {details.sections.map((g, i) => {
            const titleId = `section-${i + 1}-title`;
            return (
              <section key={g.title} aria-labelledby={titleId} data-reveal>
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
                    <ul className={`space-y-3 text-muted lg:col-span-8 ${body}`}>
                      {g.items.map((item, n) => (
                        <Bullet key={n} item={item} />
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      <div className="mt-[var(--block-gap)] border-t border-line pt-6">
        <BackLink />
      </div>
    </div>
  );
}
