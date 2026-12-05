/**
 * Small hand-drawn style mark (SVG, decorative only): the loose arrow on the WhatsApp card.
 * Stroke uses currentColor, so set the colour with a text-* class.
 */
type Variant = "arrow";

const paths: Record<Variant, { viewBox: string; d: string[]; w: number; h: number }> = {
  // A loose curved arrow pointing down-right.
  arrow: {
    viewBox: "0 0 48 32",
    w: 48,
    h: 32,
    d: ["M3 6c9 -3 19 -1 26 6s10 12 11 17", "M33 24.5l7.5 5l1.5 -8.5"],
  },
};

export default function Doodle({ variant, className = "" }: { variant: Variant; className?: string }) {
  const p = paths[variant];
  return (
    <svg
      aria-hidden
      focusable="false"
      width={p.w}
      height={p.h}
      viewBox={p.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none ${className}`}
    >
      {p.d.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
