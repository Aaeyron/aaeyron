import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import type { ProductBullet } from "@/lib/content";
import { CornerMarks, FrameBorderDraw } from "./primitives";

/**
 * Open (unboxed) building blocks for the detail pages: AI Career Copilot, TactileLens and each
 * certificate. Text sits straight on the page, set in ink with clear sizes and weights; only
 * screenshots and certificate images get a frame (ImageFrame). Sections are split by a line
 * label (number + rule), not by cards.
 */

export const caption = "font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted";
/** Body copy: 16–17px, ~1.7 line-height, ~65ch lines. */
export const body = "max-w-[65ch] text-base leading-[1.7] sm:text-[1.0625rem]";
/** Text link with an arrow (no box): "View details →", "Back to …", "View on GitHub ↗". */
export const textLink = "group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink";


/** External text link with an up-right arrow; opens in a new tab. `context` names the item for screen readers. */
export function ExternalLink({ href, children, context }: { href: string; children: ReactNode; context?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={textLink}>
      {children}
      <span className="sr-only">
        {context ? ` for ${context}` : ""} (opens in a new tab)
      </span>
      <ArrowUpRight
        size={16}
        aria-hidden
        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

export function Bullet({ item }: { item: ProductBullet }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden className="mt-[0.75em] size-1.5 shrink-0 bg-ink" />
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

/** The one framed element: a screenshot or certificate image in a bordered drafting frame with corner marks. */
export function ImageFrame({
  src,
  alt,
  sizes,
  aspect = "aspect-[16/10]",
  fit = "object-cover object-top",
  priority = false,
  label,
  fig,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  aspect?: string;
  fit?: string;
  priority?: boolean;
  /** Optional minimalist caption bar at the bottom of the frame (matching PhotoFrame). */
  label?: string;
  /** Optional technical-drawing annotation on the top border, e.g. "PRJ. 01" or "CERT. 01". */
  fig?: string;
  className?: string;
}) {
  const isContained = fit.includes("object-contain");

  return (
    <figure className={`group relative ${className}`}>
      <CornerMarks inset="-5px" />
      <div className="frame-reveal field-frame card relative border border-line bg-bg p-3 transition-colors duration-200 hover:border-line-strong">
        <FrameBorderDraw />
        {/* Fine diagonal drafting pattern in the outer mat ring (matches PhotoFrame). */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,var(--lines)_0_1px,transparent_1px_6px)]"
        />
        {fig && (
          <span aria-hidden className="annot right-4 top-0 -translate-y-1/2">
            {fig}
          </span>
        )}

        <div
          className={`relative ${aspect} overflow-hidden border border-[var(--field-line)] bg-surface ${
            isContained ? "p-2" : ""
          }`}
        >
          {/* Subtle placeholder grid & crosshair visible behind the image while loading or around contained edges. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--lines)_1px,transparent_1px),linear-gradient(to_bottom,var(--lines)_1px,transparent_1px)] bg-[size:20px_20px] opacity-60"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -translate-y-1/2 bg-line-strong opacity-60"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-6 w-px -translate-x-1/2 -translate-y-1/2 bg-line-strong opacity-60"
          />

          <div className="img-reveal relative h-full w-full overflow-hidden">
            <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={fit} />
          </div>
          <span aria-hidden className="img-scan" />
        </div>

        {label && (
          <figcaption className="relative mt-3 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-muted">
            <span className="truncate">{label}</span>
            <span aria-hidden className="h-px flex-1 bg-line" />
            <span aria-hidden className="size-1.5 shrink-0 bg-ink" />
          </figcaption>
        )}
      </div>
    </figure>
  );
}

/** Key numbers as open columns: a short ink tick, the big number, then its label. */
export function KeyNumbers({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section aria-labelledby="numbers-title">
      <h2 id="numbers-title" className={caption}>
        Key numbers
      </h2>
      <dl className={`mt-6 grid gap-8 ${stats.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`} data-reveal>
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end gap-3 border-t border-line pt-5">
            <dt className="max-w-[32ch] text-[0.9375rem] leading-snug text-muted">{s.label}</dt>
            <dd className="text-5xl font-bold leading-none tracking-[-0.04em] text-ink tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Stack as one line of plain names split by slashes (no chips). */
export function StackLine({ items, title = "Stack" }: { items: string[]; title?: string }) {
  return (
    <section aria-labelledby="stack-title" data-reveal>
      <h2 id="stack-title" className={caption}>
        {title}
      </h2>
      <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[0.9375rem] font-medium text-ink">
        {items.map((t, i) => (
          <li key={t} className="flex items-center gap-3">
            {i > 0 && (
              <span aria-hidden className="text-line-strong">
                /
              </span>
            )}
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** One section: a rule, then title on the left and the bullets on the right (from 1024px). */
export function NumberedSection({
  id,
  title,
  intro,
  items,
}: {
  id: string;
  index: number;
  title: string;
  intro?: string;
  items: ProductBullet[];
}) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-28" data-reveal>
      <div aria-hidden className="draw-x mb-6 h-px bg-line-strong" />
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-10">
        <h2 id={titleId} className="text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[1.75rem] lg:col-span-4">
          {title}
        </h2>
        <div className="lg:col-span-8">
          {intro && <p className={`mb-4 font-medium text-ink ${body}`}>{intro}</p>}
          <ul className={`space-y-3 text-muted ${body}`}>
            {items.map((item, n) => (
              <Bullet key={n} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** A small mono caption followed by its content (Overview, Goal, About…). */
export function Captioned({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className={caption}>{label}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}
