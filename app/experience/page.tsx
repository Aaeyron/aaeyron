import type { Metadata } from "next";
import { ArrowRight, CalendarDays } from "lucide-react";
import { experience, trainings } from "@/lib/content";
import { hasInternshipStarted, internshipCopy } from "@/lib/internship";
import Link from "next/link";
import InternshipText from "@/components/ui/InternshipText";
import { Highlight, LabelRule, SectionHeader } from "@/components/ui/primitives";
import { textLink } from "@/components/ui/Article";
import HomeLink from "@/components/ui/HomeLink";

// Re-render hourly so the internship "incoming" → "currently" switch also reaches the HTML and meta tags.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const internship = internshipCopy(hasInternshipStarted()).meta;
  return {
    title: "Experience",
    alternates: { canonical: "/experience" },
    description: `Aaron Seth Nagtalon's experience: ${internship}, including AI Career Copilot, an LLM resume analyzer built during the internship, and a 4-day full-stack web development training at Jairosoft.`,
  };
}

/**
 * Experience: the internship, then trainings. Everything personal (profile, early projects, tech
 * events) lives on /about. The internship section keeps the #internship anchor, which the
 * AI Career Copilot case study's Back buttons link to.
 */
export default function Experience() {
  const started = hasInternshipStarted();

  return (
    <>
      <div className="container-x pt-[var(--section-header-gap)]">
        <HomeLink />
        <SectionHeader as="h1" rule label="Experience" title={<>Where I’ve <Highlight>worked</Highlight>.</>}>
          <p>My AI/ML engineering internship and hands-on training.</p>
        </SectionHeader>
      </div>

      {/* 01 · Internship. The page title already says "Where I've worked.", so the section's only
          title is its number + label, rendered as the h2 itself (no hidden duplicate heading). */}
      <section id="internship" aria-labelledby="internship-title" className="border-t border-line pb-[var(--section-pad)] pt-[var(--section-header-gap)]">
        <div className="container-x">
          <LabelRule as="h2" id="internship-title" size="lg" className="mb-10">
            Internship
          </LabelRule>

          {/* Per job, open (no card): the role on the left and what was built on the right (from
              1024px), split by a hairline; stacked below with a hairline between. Text sits on
              the page in ink, with clear sizes doing the work a box used to. */}
          <ol className="grid gap-16">
            {experience.map((job) => (
              <li key={job.company} className="grid gap-10 lg:grid-cols-2 lg:gap-0" data-reveal>
                {/* The role. */}
                <article aria-labelledby="internship-role" className="lg:border-r lg:border-line lg:pr-14">
                  <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                    <CalendarDays size={13} aria-hidden />
                    <InternshipText field="badge" serverStarted={started} />
                  </p>
                  <h3
                    id="internship-role"
                    className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-4xl"
                  >
                    {job.role}
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-ink">
                    {job.company} <span aria-hidden className="text-line-strong">/</span>{" "}
                    <span className="font-normal text-muted">{job.type}</span>
                  </p>
                  <p className="mt-4 max-w-[48ch] text-base leading-[1.7] text-muted">
                    {job.companyNote} Started <time dateTime={job.start.iso}>{job.start.label}</time>.
                  </p>
                </article>

                {/* The project(s) built during it. */}
                {job.builtDuring.map((product) => (
                  <article
                    key={product.slug}
                    aria-labelledby={`built-${product.slug}`}
                    className="border-t border-line pt-10 lg:border-t-0 lg:pl-14 lg:pt-0"
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">Built during this internship</p>
                    <h3
                      id={`built-${product.slug}`}
                      className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[1.75rem]"
                    >
                      {product.title}
                    </h3>
                    <p className="mt-3 max-w-[60ch] text-base leading-[1.7] text-muted sm:text-[1.0625rem]">{product.summary}</p>
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-ink">
                      {product.summaryStack.join("  /  ")}
                    </p>
                    <Link href={`/experience/${product.slug}`} className={`${textLink} mt-5`}>
                      View project details <span className="sr-only">: {product.title}</span>
                      <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </article>
                ))}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 02 · Training. Same open two-column layout as the internship. */}
      <section id="training" aria-labelledby="training-title" className="border-t border-line pb-[var(--section-pad)] pt-[var(--section-header-gap)]">
        <div className="container-x">
          <LabelRule as="h2" id="training-title" size="lg" className="mb-10">
            Training
          </LabelRule>

          <ol className="grid gap-16">
            {trainings.map((training) => (
              <li key={training.id} data-reveal>
                <article aria-labelledby={`training-${training.id}`} className="grid gap-10 lg:grid-cols-2 lg:gap-0">
                  <div className="lg:border-r lg:border-line lg:pr-14">
                    <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
                      <CalendarDays size={13} aria-hidden />
                      {training.duration}
                    </p>
                    <h3
                      id={`training-${training.id}`}
                      className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-4xl"
                    >
                      {training.title}
                    </h3>
                    <p className="mt-3 text-lg font-semibold text-ink">
                      {training.org} <span aria-hidden className="text-line-strong">/</span>{" "}
                      <span className="font-normal text-muted">{training.type}</span>
                    </p>
                    <p className="mt-4 max-w-[48ch] text-base leading-[1.7] text-muted">{training.summary}</p>
                  </div>

                  <div className="border-t border-line pt-10 lg:border-t-0 lg:pl-14 lg:pt-0">
                    <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">What I worked on</p>
                    <ul className="mt-4 grid max-w-[60ch] gap-4 text-base leading-[1.7] text-muted sm:text-[1.0625rem]">
                      {training.work.map((item) => (
                        <li key={item.lead}>
                          <span className="font-semibold text-ink">{item.lead}</span> {item.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
