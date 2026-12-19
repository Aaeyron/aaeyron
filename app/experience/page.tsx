import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { experience, hackathons, trainings } from "@/lib/content";
import { hasInternshipStarted, internshipCopy } from "@/lib/internship";
import Link from "next/link";
import InternshipText from "@/components/ui/InternshipText";
import { Highlight, LabelRule, SectionHeader } from "@/components/ui/primitives";
import { ExternalLink, body, textLink } from "@/components/ui/Article";
import HomeLink from "@/components/ui/HomeLink";

// Re-render hourly so the internship "incoming" → "currently" switch also reaches the HTML and meta tags.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const internship = internshipCopy(hasInternshipStarted()).meta;
  return {
    title: "Experience",
    alternates: { canonical: "/experience" },
    description: `Aaron Seth Nagtalon's experience: ${internship}, including AI Career Copilot, an LLM resume analyzer built during the internship, two AI hackathons, and a 4-day full-stack web development training at Jairosoft.`,
  };
}

type EntryProps = {
  id: string;
  /** What kind of entry it is: "Internship", "Hackathon", "Training". */
  kind: string;
  date: ReactNode;
  title: string;
  /** Company, result or organizer, in ink under the title. */
  org: string;
  text: ReactNode;
  listLabel: string;
  items: { lead?: string; text: string }[];
  stack?: string[];
  link?: ReactNode;
};

/** One row, same as a row on /services: the entry on the left, a short list on the right (from 1024px). */
function Entry({ id, kind, date, title, org, text, listLabel, items, stack, link }: EntryProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid-12 scroll-mt-28 gap-y-6 border-t border-line py-10 sm:py-12"
      data-reveal
    >
      <div className="col-span-4 sm:col-span-8 lg:col-span-5">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
          <span className="text-ink">{kind}</span> <span aria-hidden className="text-line-strong">/</span> {date}
        </p>
        <h2 id={`${id}-title`} className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.75rem]">
          {title}
        </h2>
        <p className="mt-2 text-[0.9375rem] font-medium text-ink">{org}</p>
        <p className="mt-2 max-w-[44ch] text-[0.9375rem] leading-[1.7] text-muted">{text}</p>
      </div>
      <div className="col-span-4 sm:col-span-8 lg:col-span-6 lg:col-start-7">
        <LabelRule as="h3" className="mb-1">{listLabel}</LabelRule>
        <ul>
          {items.map((item) => (
            <li key={item.text} className="flex gap-4 border-b border-line py-3 text-[0.9375rem] leading-[1.6] text-ink last:border-b-0">
              <span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-line-strong" />
              <span>
                {item.lead && <span className="font-semibold">{item.lead} </span>}
                {item.text}
              </span>
            </li>
          ))}
        </ul>
        {stack && <p className="mt-3 text-sm text-muted">{stack.join(" / ")}</p>}
        {link && <div className="mt-2">{link}</div>}
      </div>
    </section>
  );
}

const detailsLink = (href: string, label: string, context: string) => (
  <Link href={href} className={textLink}>
    {label} <span className="sr-only">: {context}</span>
    <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
  </Link>
);

const toItems = (points: string[]) => points.map((text) => ({ text }));

const jumpLinks = [
  ...experience.map((job) => ({ id: "internship", label: `${job.role}, ${job.company}` })),
  ...hackathons.map((h) => ({ id: h.id, label: h.shortTitle })),
  ...trainings.map((t) => ({ id: t.id, label: `${t.org} training` })),
];

/**
 * Experience: the internship, hackathons, then trainings, in the same open layout as /services (an intro
 * with a jump list, then one hairline row per entry). The internship keeps the #internship anchor, which
 * the AI Career Copilot case study's Back buttons link to.
 */
export default function Experience() {
  const started = hasInternshipStarted();

  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <HomeLink />

      <SectionHeader as="h1" rule label="Experience" title={<>Where I’ve <Highlight>worked</Highlight>.</>} />

      {/* Intro + jump list */}
      <div className="grid-12 gap-y-8" data-reveal>
        <p className={`${body} col-span-4 text-ink sm:col-span-8 lg:col-span-5`}>
          My AI/ML engineering internship, hackathons and hands-on training.
        </p>
        <nav aria-label="Experience on this page" className="col-span-4 sm:col-span-8 lg:col-span-6 lg:col-start-7">
          <LabelRule className="mb-2">On this page</LabelRule>
          <ul className="grid sm:grid-cols-2 sm:gap-x-8">
            {jumpLinks.map((link) => (
              <li key={link.id} className="border-b border-line">
                <a href={`#${link.id}`} className="group flex min-h-11 items-center justify-between gap-3 py-2 text-[0.9375rem] text-ink">
                  {link.label}
                  <ArrowDown size={14} aria-hidden className="shrink-0 text-muted transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-[var(--section-pad)] border-b border-line">
        {experience.map((job) =>
          job.builtDuring.map((product) => (
            <Entry
              key={product.slug}
              id="internship"
              kind={job.type}
              date={<InternshipText field="badge" serverStarted={started} />}
              title={job.role}
              org={job.company}
              text={
                <>
                  {job.companyNote} Started <time dateTime={job.start.iso}>{job.start.label}</time>.
                </>
              }
              listLabel={`Built: ${product.titleHighlight}`}
              items={toItems(product.points)}
              stack={product.summaryStack}
              link={detailsLink(`/experience/${product.slug}`, "View project details", product.title)}
            />
          )),
        )}

        {hackathons.map((h) => (
          <Entry
            key={h.id}
            id={h.id}
            kind="Hackathon"
            date={h.date}
            title={h.title}
            org={h.result}
            text={h.summary}
            listLabel={`Built: ${h.project.name}`}
            items={toItems(h.project.points)}
            stack={h.project.stack}
            link={
              h.link.external ? (
                <ExternalLink href={h.link.href} context={h.project.name}>
                  {h.link.label}
                </ExternalLink>
              ) : (
                detailsLink(h.link.href, h.link.label, h.title)
              )
            }
          />
        ))}

        {trainings.map((t) => (
          <Entry
            key={t.id}
            id={t.id}
            kind="Training"
            date={t.duration}
            title={t.title}
            org={`${t.org} (${t.type})`}
            text={t.summary}
            listLabel="What I worked on"
            items={t.work}
          />
        ))}
      </div>
    </div>
  );
}
