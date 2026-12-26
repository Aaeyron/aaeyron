import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SelectedProject } from "@/lib/content";
import { LabelRule } from "../ui/primitives";
import { ExternalLink, ImageFrame, textLink } from "../ui/Article";

type Props = {
  project: SelectedProject;
  index: number;
  total: number;
  /** Full-width layout (used when only one project is listed): image left, text right from 1024px. */
  wide?: boolean;
};

/**
 * One project, open layout (no card). A line label (bold label and a rule) heads it; the
 * screenshot, when set, is the only framed box (left in the wide layout, on top otherwise).
 * Text: status line, title, category, description, then "View details" (when the project has
 * its own page), "View live site" and "View on GitHub" as text links with arrows.
 */
export default function SelectedProjectCard({ project, index, wide = false }: Props) {
  return (
    <article id={project.slug} aria-labelledby={`sp-${project.slug}`} className="flex w-full flex-col">
      <LabelRule className="mb-8">
        {project.label ?? "Project"}
      </LabelRule>

      <div className={`grid gap-8 ${wide && project.image ? "lg:grid-cols-[min(45%,480px)_minmax(0,1fr)] lg:items-center lg:gap-12" : ""}`}>
        {project.image && (
          <ImageFrame
            src={project.image.src}
            alt={project.image.alt}
            label="Preview"
            fig={`Prj. ${String(index + 1).padStart(2, "0")}`}
            sizes={wide ? "(min-width: 1024px) 480px, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
            className={wide ? "w-full max-w-[480px]" : ""}
          />
        )}

        <div className="flex min-w-0 flex-col">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
            {project.badges.join("  ·  ")}
          </p>
          <h3
            id={`sp-${project.slug}`}
            className="mt-3 text-4xl font-bold leading-none tracking-[-0.04em] text-ink sm:text-5xl"
          >
            {project.title}
          </h3>
          <p className="mt-4 text-lg font-medium text-ink">{project.category}</p>
          <p className="mt-5 max-w-[60ch] text-base leading-[1.7] text-muted sm:text-[1.0625rem]">{project.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
            {project.hasDetails && (
              <Link href={`/projects/${project.slug}`} className={textLink}>
                View details <span className="sr-only">: {project.title}</span>
                <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            )}
            {project.live && (
              <ExternalLink href={project.live} context={project.title}>
                View live site
              </ExternalLink>
            )}
            {project.repo ? (
              <ExternalLink href={project.repo} context={project.title}>
                View on GitHub
              </ExternalLink>
            ) : (
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted">Repository coming soon</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
