import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import type { ProductBullet } from "@/lib/content";
import { CornerMarks, LabelRule } from "./primitives";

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

const pad = (n: number) => String(n).padStart(2, "0");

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

/** The one framed element: a screenshot or certificate image in a bordered box with corner marks. */
export function ImageFrame({
  src,
  alt,
  sizes,
  aspect = "aspect-[16/10]",
  fit = "object-cover object-top",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  aspect?: string;
  fit?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={`field-frame card relative border border-line bg-bg p-2.5 ${className}`}>
      <CornerMarks inset="-4px" />
      <span aria-hidden className="tex tex-lines" />
      <div className={`relative ${aspect} overflow-hidden border border-[var(--field-line)] bg-surface`}>
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={fit} />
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

/** One numbered section: line label, then title on the left and the bullets on the right (from 1024px). */
export function NumberedSection({
  id,
  index,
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
      <LabelRule index={pad(index)} className="mb-6">
        Section
      </LabelRule>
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
