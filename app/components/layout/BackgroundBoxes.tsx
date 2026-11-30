import type { CSSProperties } from "react";

/**
 * Background squares: large outlined boxes scattered freely behind every page and the footer,
 * across the whole width (edges and centre), a little unbalanced on purpose, with a couple
 * overlapping. Each has its own twist (plain, dashed, a double offset outline, a slight tilt,
 * a faint fill). Faint (--line), behind all content (cards cover them), static.
 * Positions are percentages of the page, so they spread the same way on every page and width;
 * `x` is the box centre. Styles: .bg-boxes / .bg-box in globals.css (smaller on phones).
 */
type Box = { x: string; y: string; size: number; look?: "dashed" | "double" | "tilt" | "fill" };

const pageBoxes: Box[] = [
  { x: "6%", y: "3%", size: 240 },
  { x: "58%", y: "9%", size: 150, look: "dashed" },
  { x: "88%", y: "17%", size: 210, look: "double" },
  { x: "31%", y: "27%", size: 280 },
  { x: "36%", y: "31%", size: 120, look: "tilt" },
  { x: "74%", y: "44%", size: 190, look: "fill" },
  { x: "12%", y: "55%", size: 160, look: "dashed" },
  { x: "52%", y: "66%", size: 300, look: "double" },
  { x: "93%", y: "74%", size: 130, look: "tilt" },
  { x: "22%", y: "86%", size: 220, look: "fill" },
];

/** Extra squares on the home page only (rendered by app/page.tsx), on top of the page set. */
const homeBoxes: Box[] = [
  { x: "44%", y: "1%", size: 130, look: "tilt" },
  { x: "79%", y: "6%", size: 260 },
  { x: "17%", y: "16%", size: 190, look: "double" },
  { x: "66%", y: "24%", size: 140, look: "fill" },
  { x: "3%", y: "38%", size: 230 },
  { x: "47%", y: "47%", size: 170, look: "dashed" },
  { x: "84%", y: "60%", size: 250, look: "double" },
  { x: "70%", y: "92%", size: 180, look: "dashed" },
];

/** A smaller set for the footer, so the drawing carries on below the page. */
const footerBoxes: Box[] = [
  { x: "9%", y: "12%", size: 170, look: "dashed" },
  { x: "61%", y: "34%", size: 230, look: "double" },
  { x: "94%", y: "8%", size: 140, look: "tilt" },
];

const sets = { page: pageBoxes, home: homeBoxes, footer: footerBoxes };

/** Place inside a `relative isolate` parent that clips overflow (<main> and the footer). */
export default function BackgroundBoxes({ set = "page" }: { set?: keyof typeof sets }) {
  const boxes = sets[set];
  return (
    <div aria-hidden className="bg-boxes">
      {boxes.map((b) => (
        <span
          key={`${b.x}-${b.y}`}
          className={`bg-box ${b.look ? `bg-box-${b.look}` : ""}`}
          style={{ left: b.x, top: b.y, "--box": `${b.size}px` } as CSSProperties}
        />
      ))}
    </div>
  );
}
