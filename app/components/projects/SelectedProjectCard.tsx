import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { SelectedProject } from "@/lib/content";
import { CornerMarks, Label, Tag } from "../ui/primitives";

type Props = {
  project: SelectedProject;
  index: number;
  total: number;
  /** Full-width card (used when only one project is listed): image left, text right from 1024px. */
  wide?: boolean;
};

/**
 * Text-first project card. If `project.image` is set in lib/content.ts, a screenshot panel
 * appears on top (or on the left in the wide layout); otherwise the card is text-only.
 * Footer: "View details" (when the project has its own page), "View live site" and "View on GitHub", all
 * text links with an arrow.
 */
export default function SelectedProjectCard({ project, index, total, wide = false }: Props) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <article
      id={project.slug}
      aria-labelledby={`sp-${project.slug}`}
      className={`card relative flex w-full flex-col border border-line bg-bg ${
        wide && project.image ? "lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : ""
      }`}
    >
      <CornerMarks />

      {/* Screenshot: padded like the certificate images, so the frame has breathing room on
          every side (framed box, faint texture ring, corner marks, then the image). */}
      {project.image && (
        <div
          className={`border-b border-line p-6 sm:p-7 ${
            wide ? "lg:flex lg:items-center lg:border-b-0 lg:border-r lg:p-8" : ""
          }`}
        >
          <figure className="field-frame relative w-full border border-line bg-bg p-2.5">
            <CornerMarks inset="-4px" />
            <span aria-hidden className="tex tex-lines" />
            <div className="relative aspect-[16/10] overflow-hidden border border-[var(--field-line)] bg-surface">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes={wide ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
                className="object-cover object-top"
              />
            </div>
          </figure>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-xs text-muted">
            <span className="text-ink">{num}</span> / {String(total).padStart(2, "0")}
          </span>
          <ul className="flex flex-wrap justify-end gap-1.5" aria-label="Status">
            {project.badges.map((b) => (
              <li key={b}>
                <Tag accent>{b}</Tag>
              </li>
            ))}
          </ul>
        </div>

        <span
          aria-hidden
          className="draw-x mt-6 block h-px w-8 bg-ink"
        />

        <h3 id={`sp-${project.slug}`} className="mt-5 text-2xl font-semibold tracking-[-0.025em] sm:text-[1.75rem]">
          {project.title}
        </h3>
        {project.label && <p className="mt-1 text-sm font-medium text-muted">{project.label}</p>}

        <div className="mt-4">
          <Label plain wrap>
            {project.category}
          </Label>
        </div>

        <p className="mt-5 text-[0.975rem] text-muted">{project.description}</p>

        <div className="mt-auto pt-8">
          <div className="flex min-h-11 flex-wrap items-center gap-x-6 border-t border-line pt-3">
            {project.hasDetails && (
              <Link
                href={`/projects/${project.slug}`}
                className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink"
              >
                View details <span className="sr-only">: {project.title}</span>
                <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink"
              >
                View live site <span className="sr-only">: {project.title} (opens in a new tab)</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-ink"
              >
                View on GitHub <span className="sr-only">: {project.title}</span>
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ) : (
              <Label>Repository coming soon</Label>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
