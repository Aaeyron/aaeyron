import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LabelRule } from "../ui/primitives";

const capabilities = [
  {
    index: "01",
    title: "Plan & structure",
    text: "Break down the problem, design the flow, and keep the stack simple.",
  },
  {
    index: "02",
    title: "Build with AI tools",
    text: "Use Codex, Antigravity, Claude Code, and scite.ai to build and research in steps.",
  },
  {
    index: "03",
    title: "Test & deliver",
    text: "Review every detail, test edge cases, and ship working software.",
  },
];

const proofLinks = [
  {
    index: "01",
    label: "View all certificates",
    note: "Courses and credentials",
    href: "/certificates",
  },
  {
    index: "02",
    label: "View all experiences",
    note: "Internship, hackathons, and training",
    href: "/experience",
  },
  {
    index: "03",
    label: "Read my stories",
    note: "Notes from my journey",
    href: "/blog",
  },
];

/**
 * Home page "03 Proof of identity and capabilities": compact, open, unboxed 2-column layout.
 * Left: short capabilities rail with pure drafting hairlines. Right: three interactive proof links.
 */
export default function ProofOfIdentity() {
  return (
    <div className="grid-12 gap-y-12" data-reveal>
      {/* Left: grounded capabilities rail (no box) */}
      <div className="col-span-4 sm:col-span-8 lg:col-span-5">
        <LabelRule className="mb-6">Capabilities</LabelRule>
        <ol className="relative space-y-7 pl-6">
          <span aria-hidden className="absolute bottom-2 left-[4px] top-2 w-px bg-line-strong" />
          {capabilities.map((item) => (
            <li key={item.index} className="relative">
              <span aria-hidden className="absolute -left-6 top-1.5 size-[9px] border border-ink bg-page" />
              <h3 className="flex items-baseline gap-2.5 text-lg font-semibold tracking-[-0.02em] text-ink">
                <span className="font-mono text-xs font-normal text-muted">{item.index}</span>
                {item.title}
              </h3>
              <p className="mt-1.5 max-w-[44ch] text-[0.9375rem] leading-[1.65] text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Right: direct proof links */}
      <div className="col-span-4 sm:col-span-8 lg:col-span-6 lg:col-start-7">
        <LabelRule className="mb-4">Where to look</LabelRule>
        <ul className="border-t border-line">
          {proofLinks.map((item) => (
            <li key={item.href} className="border-b border-line">
              <Link
                href={item.href}
                className="group relative flex min-h-16 items-center justify-between gap-4 py-4"
              >
                {/* Hover ink sweep along the bottom hairline */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 -bottom-px h-[1.5px] origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
                <div className="min-w-0">
                  <p className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-muted">{item.index}</span>
                    <span className="text-lg font-semibold tracking-[-0.02em] text-ink transition-transform duration-200 group-hover:translate-x-1 sm:text-xl">
                      {item.label}
                    </span>
                  </p>
                  <p className="mt-1 pl-7 text-sm text-muted">{item.note}</p>
                </div>
                <ArrowRight
                  size={18}
                  aria-hidden
                  className="shrink-0 text-ink transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
