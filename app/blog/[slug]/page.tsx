import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/content";
import { LabelRule, enterStyle } from "@/components/ui/primitives";
import { body, caption, textLink } from "@/components/ui/Article";

const findPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

/** One static page per blog post. */
export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    alternates: { canonical: `/blog/${post.slug}` },
    description: post.summary,
  };
}

/** "← Back to Blog": matches "← Back to Projects" and "← Back to Certificates". */
function BackLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/blog" className={`${textLink} ${className}`}>
      <ArrowLeft size={16} aria-hidden className="transition-transform duration-200 group-hover:-translate-x-0.5" />
      Back to Blog
    </Link>
  );
}

/** Pure-line architectural drafting marks for the left margin (desktop only, no icons). */
function LeftMarginLines() {
  return (
    <aside
      aria-hidden
      className="pointer-events-none hidden select-none flex-col items-end pr-10 pt-1 text-line-strong lg:flex"
    >
      {/* Top corner tick + vertical ruler notches */}
      <svg width="24" height="120" viewBox="0 0 24 120" fill="none" stroke="currentColor" strokeWidth={1}>
        <path d="M8 1h15v119" opacity={0.7} />
        <path d="M15 20h8M18 36h5M18 52h5M12 68h11M18 84h5M18 100h5" opacity={0.55} />
      </svg>

      {/* Quiet vertical dashed guide */}
      <span className="w-px flex-1 border-r border-dashed border-line-strong/55" />

      {/* Subtle diagonal line accent + bottom tick */}
      <svg width="24" height="72" viewBox="0 0 24 72" fill="none" stroke="currentColor" strokeWidth={1}>
        <path d="M23 0v71H11" opacity={0.7} />
        <path d="M13 18l10 -10M13 28l10 -10M13 38l10 -10" opacity={0.4} />
        <path d="M16 56h7" opacity={0.55} />
      </svg>
    </aside>
  );
}

/** Pure-line architectural drafting marks for the right margin (desktop only, no icons). */
function RightMarginLines() {
  return (
    <aside
      aria-hidden
      className="pointer-events-none hidden select-none flex-col items-start pl-10 pt-1 text-line-strong lg:flex"
    >
      {/* Top corner bracket + subtle diagonal hatch lines */}
      <svg width="24" height="96" viewBox="0 0 24 96" fill="none" stroke="currentColor" strokeWidth={1}>
        <path d="M16 1H1v95" opacity={0.7} />
        <path d="M1 22l10 -10M1 32l10 -10M1 42l10 -10" opacity={0.4} />
        <path d="M1 64h9M1 80h5" opacity={0.55} />
      </svg>

      {/* Quiet solid hairline guide */}
      <span className="w-px flex-1 bg-line/80" />

      {/* Bottom stepped ticks + corner return */}
      <svg width="24" height="84" viewBox="0 0 24 84" fill="none" stroke="currentColor" strokeWidth={1}>
        <path d="M1 0v83h14" opacity={0.7} />
        <path d="M1 16h5M1 32h10M1 48h5M1 64h7" opacity={0.55} />
      </svg>
    </aside>
  );
}

/**
 * /blog/[slug]: full reading view for one blog entry, opened from "Read full story" on /blog.
 * Open layout (no cards), same building blocks as /certificates/[id] and /projects/tactilelens,
 * with pure-line drafting marks flanking the centered story column on desktop.
 * Not in the nav, so the navbar keeps Blog active (isActivePath matches /blog/*).
 */
export default async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = blogPosts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const post = blogPosts[index];
  const entryNum = `Entry 0${index + 1}`;

  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <div className="enter mb-[var(--section-header-gap)]">
        <BackLink />
      </div>

      <article>
        <header className="mb-[var(--section-header-gap)] max-w-3xl">
          <div className="enter" style={enterStyle(0)}>
            <LabelRule className="mb-5">{post.tag}</LabelRule>
          </div>
          <h1 className="h2 enter text-ink" style={enterStyle(1)}>
            {post.title}
          </h1>
          <p className="enter mt-5 font-mono text-xs uppercase tracking-[0.08em] text-muted" style={enterStyle(2)}>
            {entryNum} <span aria-hidden>·</span> <time dateTime={post.dateIso}>{post.date}</time>{" "}
            <span aria-hidden>·</span> {post.readTime}
          </p>
          <p className="enter mt-6 text-lg leading-[1.7] text-muted sm:text-xl" style={enterStyle(3)}>
            {post.summary}
          </p>
        </header>

        <div className="border-t border-line pt-10" data-reveal>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,65ch)_minmax(0,1fr)]">
            <LeftMarginLines />

            <div className="mx-auto w-full max-w-[65ch]">
              <div className="space-y-6">
                {post.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={`${body} leading-[1.75] text-ink`}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Pure hairline divider above Takeaway */}
              <div aria-hidden className="my-9 flex items-center">
                <span className="h-2 w-px bg-line-strong" />
                <span className="h-px flex-1 bg-line" />
                <span className="h-2 w-px bg-line-strong" />
              </div>

              <div className="border-l border-line-strong pl-5">
                <p className={caption}>Takeaway</p>
                <p className="mt-2 max-w-[60ch] text-[0.9375rem] leading-[1.65] text-muted">{post.takeaway}</p>
              </div>

              {post.relatedLink && (
                <div className="mt-8">
                  <Link href={post.relatedLink.href} className={textLink}>
                    {post.relatedLink.label}
                    <ArrowRight
                      size={16}
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              )}
            </div>

            <RightMarginLines />
          </div>
        </div>
      </article>

      <div className="mt-[var(--block-gap)] border-t border-line pt-6">
        <BackLink />
      </div>
    </div>
  );
}
