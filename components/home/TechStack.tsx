import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { techStack } from "@/lib/content";
import TechChip from "../stack/TechChip";
import { Highlight, Label, SectionHeader } from "../ui/primitives";

/**
 * Details, matching the other sections (blue only on the numbers):
 * - header: blue "03" and the drawn-in grey rule (SectionHeader `rule`).
 * - group headings: a short ink tick, the blue group number, a neutral hairline.
 * - items: TechChip (static labels with the card shadow; they don't react on hover).
 * A "See the full stack" link in the header's action slot goes to /stack.
 * Home shows only a few groups (HOME_GROUPS); a closing line names the rest and links to /stack.
 */

/** Groups shown on Home, by name from lib/content.ts `techStack`. Everything is on /stack. */
const HOME_GROUPS = ["Frontend & Mobile", "Backend", "Databases", "Design"];
const homeGroups = techStack.filter((g) => HOME_GROUPS.includes(g.group));
const otherGroups = techStack.filter((g) => !HOME_GROUPS.includes(g.group));
const otherCount = otherGroups.reduce((n, g) => n + g.items.length, 0);
export default function TechStack() {
  return (
    <section aria-labelledby="stack-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHeader
          rule
          id="stack-title"
          index="02"
          label="Tech Stack"
          title={<>What I <Highlight>work</Highlight> with.</>}
          action={
            <Link
              href="/stack"
              className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink"
            >
              See the full stack
              <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          }
        >
          <p>The frameworks, backends, databases and design tools I use most. The full stack has the rest.</p>
        </SectionHeader>

        <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
          {homeGroups.map((group, g) => (
            <div key={group.group}>
              <h3 className="mb-4 flex items-center gap-3" data-reveal>
                <span aria-hidden className="h-4 w-0.5 shrink-0 bg-ink" />
                <Label index={String(g + 1).padStart(2, "0")}>{group.group}</Label>
                <span aria-hidden className="h-px min-w-6 flex-1 bg-line" />
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item.name} data-reveal>
                    <TechChip item={item} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* The rest, named, with a link to the full stack. */}
        {otherGroups.length > 0 && (
          <div className="mt-12" data-reveal>
            <div aria-hidden className="flex items-center">
              <span className="h-2 w-px bg-line-strong" />
              <span className="h-px flex-1 bg-line" />
              <span className="h-2 w-px bg-line-strong" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
              <p className="text-[0.9375rem] text-muted">
                {otherCount} more in {otherGroups.map((g) => g.group).join(", ").replace(/, ([^,]*)$/, " and $1")}.
              </p>
              <Link href="/stack" className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink">
                View the full stack
                <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
