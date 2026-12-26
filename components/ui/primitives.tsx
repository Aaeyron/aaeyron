import type { CSSProperties, ReactNode } from "react";

type LabelProps = {
  children: ReactNode;
  /** Section index shown in ink, e.g. "01". */
  index?: string;
  accent?: boolean;
  /** Keep original casing (tech names, categories). */
  plain?: boolean;
  /** Allow long text to wrap (e.g. long categories on mobile). */
  wrap?: boolean;
  /**
   * Section label: semibold (.chip-section). On by default for numbered labels ("01 …");
   * LabelRule and SectionHeader always set it. Tags, badges and "//" labels stay regular.
   */
  section?: boolean;
  className?: string;
};

/** Sharp-cornered label box for small text: section labels, dates, categories, metadata. */
export function Label({ children, index, accent, plain, wrap, section, className = "" }: LabelProps) {
  const isSection = section ?? (!!index && index !== "//");
  return (
    <span
      className={`chip ${isSection ? "chip-section" : ""} ${accent ? "chip-accent" : ""} ${plain ? "chip-plain" : ""} ${wrap ? "chip-wrap" : ""} ${className}`}
    >
      {index && (
        <>
          <span className="text-ink">{index}</span>
          <span aria-hidden className="h-3 w-px bg-line-strong" />
        </>
      )}
      <span>{children}</span>
    </span>
  );
}

/** Tech tags and status badges. */
export function Tag({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <Label accent={accent} plain={!accent}>
      {children}
    </Label>
  );
}

/**
 * Crop marks at the four corners of the nearest `relative` parent.
 * Decorative: aria-hidden, no pointer events. `hover` turns them ink
 * when a parent `.group` (a link) is hovered or focused.
 */
export function CornerMarks({ hover = false, inset = "-5px" }: { hover?: boolean; inset?: string }) {
  const cls = `corner ${hover ? "corner-hover" : ""}`;
  // Each mark "draws in" from its own corner when its container reveals.
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0">
      <span className={cls} style={{ top: inset, left: inset, borderTopWidth: 1, borderLeftWidth: 1, transformOrigin: "top left" }} />
      <span className={cls} style={{ top: inset, right: inset, borderTopWidth: 1, borderRightWidth: 1, transformOrigin: "top right" }} />
      <span className={cls} style={{ bottom: inset, left: inset, borderBottomWidth: 1, borderLeftWidth: 1, transformOrigin: "bottom left" }} />
      <span className={cls} style={{ bottom: inset, right: inset, borderBottomWidth: 1, borderRightWidth: 1, transformOrigin: "bottom right" }} />
    </span>
  );
}

/**
 * Self-drawing 1px SVG perimeter stroke for PhotoFrame and ImageFrame.
 * Animates stroke-dashoffset 1 → 0 when its parent .enter or [data-reveal].is-visible triggers.
 */
export function FrameBorderDraw() {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      className="pointer-events-none absolute -inset-px z-20 h-[calc(100%+2px)] w-[calc(100%+2px)]"
    >
      <rect
        x="0.5"
        y="0.5"
        width="99"
        height="99"
        pathLength={1}
        vectorEffect="non-scaling-stroke"
        className="frame-stroke"
      />
    </svg>
  );
}

/**
 * Section label: plain bold text followed by a thin grey rule that draws in (no box, no number).
 * `size="lg"` when the label is the section's only title (e.g. About's "Focus"); the default is a
 * smaller label above a heading or a group. Decorative rule is aria-hidden.
 */
export function LabelRule({
  children,
  className = "",
  as: Tag = "div",
  id,
  size = "sm",
}: {
  /** No longer shown (labels have no numbers); kept so older call sites still type-check. */
  index?: string;
  children: ReactNode;
  className?: string;
  /** Render the label row as a heading (e.g. "h2") when it is the section's only title. */
  as?: "div" | "h2" | "h3";
  id?: string;
  size?: "sm" | "lg";
}) {
  const text =
    size === "lg"
      ? "text-2xl tracking-[-0.02em] sm:text-[1.75rem]"
      : "text-[0.9375rem] tracking-[-0.01em]";
  return (
    <Tag id={id} className={`flex items-center gap-4 font-semibold text-ink ${text} ${className}`}>
      <span className="min-w-0">{children}</span>
      <span aria-hidden className="draw-x h-px min-w-8 flex-1 bg-line-strong" />
    </Tag>
  );
}

/**
 * Highlights one key phrase inside a paragraph (medium ink, or bold).
 * If the phrase isn't found, the text renders unchanged.
 */
export function Emphasis({ text, phrase, bold = false }: { text: string; phrase: string; bold?: boolean }) {
  const at = text.indexOf(phrase);
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      {bold ? (
        <strong className="font-semibold text-ink">{phrase}</strong>
      ) : (
        <span className="font-medium text-ink">{phrase}</span>
      )}
      {text.slice(at + phrase.length)}
    </>
  );
}

/**
 * 1px bordered container with corner marks and an optional index tab on the
 * top border. With `hover`, the border, corner marks and index turn ink
 * on hover / keyboard focus (it also becomes a `.group` for child effects).
 */
export function Panel({
  index,
  hover = false,
  className = "",
  children,
}: {
  index?: string;
  hover?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative border border-line bg-bg ${
        // Only hover panels need the colour transition; leaving it off lets a `.card`
        // class supply its own (shadow + lift) transition.
        hover ? "group transition-colors duration-200 hover:border-ink focus-within:border-ink" : ""
      } ${className}`}
    >
      <CornerMarks hover={hover} />
      {index && (
        <span
          aria-hidden
          className={`chip absolute -top-2.5 left-4 z-10 py-0 text-[0.65rem] ${
            hover
              ? "transition-colors duration-200 group-hover:border-ink group-hover:text-ink group-focus-within:border-ink group-focus-within:text-ink"
              : ""
          }`}
        >
          {index}
        </span>
      )}
      {children}
    </div>
  );
}

/** Stagger position for the page-load entrance: use with className="enter". */
export const enterStyle = (i: number) => ({ "--enter-i": i }) as CSSProperties;

type SectionHeaderProps = {
  index?: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
  action?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  /** Adds a thin rule after the label that draws in. */
  rule?: boolean;
};

/**
 * Label (bold text + rule), heading, optional intro text and action link. `index` and `rule` are
 * no longer shown; kept so older call sites still type-check.
 * Page headers (as="h1") skip the label box and start at the heading, with the page-load
 * entrance: heading → text → action. `label` still names the page in the code.
 * Section headers (h2) scroll-reveal: label + heading first, then the action.
 */
export function SectionHeader({ label, title, children, action, id, as: H = "h2" }: SectionHeaderProps) {
  const isPage = H === "h1";

  return (
    <div className="mb-[var(--section-header-gap)] flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="measure" {...(isPage ? {} : { "data-reveal": true })}>
        {/* Page headers (h1) go straight to the heading. Section headers (h2) get a bold label
            with a rule above the heading (no box, no number). */}
        {!isPage && <LabelRule className="mb-5">{label}</LabelRule>}
        <H id={id} className={`${isPage ? "display enter" : "h2"}`} style={isPage ? enterStyle(1) : undefined}>
          {title}
        </H>
        {children && (
          <div className={`mt-5 text-muted ${isPage ? "enter" : ""}`} style={isPage ? enterStyle(2) : undefined}>
            {children}
          </div>
        )}
      </div>
      {action && (
        <div
          className={`shrink-0 ${isPage ? "enter" : ""}`}
          style={isPage ? enterStyle(3) : undefined}
          {...(isPage ? {} : { "data-reveal": true })}
        >
          {action}
        </div>
      )}
    </div>
  );
}

/** One highlighted word in the accent colour, in page and section titles only (the only blue text on the site). */
export function Highlight({ children }: { children: ReactNode }) {
  return <span className="text-accent-text">{children}</span>;
}
