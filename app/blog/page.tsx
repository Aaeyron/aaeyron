import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { blogPosts, profile } from "@/lib/content";
import HomeLink from "@/components/ui/HomeLink";
import { Highlight, LabelRule, SectionHeader } from "@/components/ui/primitives";
import { body, caption, textLink } from "@/components/ui/Article";

export const metadata: Metadata = {
  title: "Blog",
  alternates: { canonical: "/blog" },
  description: `Short notes and stories from ${profile.name}: writing my first “Hello, World!” in Java, studying IT without a laptop, joining my first hackathon, and focusing on GenAI, prompt engineering, and agentic workflows.`,
};

/**
 * /blog: short journal entries (lib/content.ts `blogPosts`). Same open, unboxed layout and
 * hairline rows as /services, adjusted for reading:
 * - intro: a short line on the left, and a jump list of every post on the right.
 * - each post: metadata, title and summary on the left (sticky on large screens); full reading
 *   paragraphs and a left-bordered takeaway on the right.
 * - close: the tick-ended rule and contact line used on About and Services.
 */
export default function Blog() {
  return (
    <div className="container-x section pt-[var(--section-header-gap)]">
      <HomeLink />

      <SectionHeader as="h1" rule label="Blog" title={<>Notes from my <Highlight>journey</Highlight>.</>} />

      {/* Intro + jump list (same layout as /services) */}
      <div className="grid-12 gap-y-8" data-reveal>
        <p className={`${body} col-span-4 text-ink sm:col-span-8 lg:col-span-5`}>
          Honest reflections on starting from scratch, studying IT without a laptop, joining my first hackathon, and
          what I’m focused on building with AI this year.
        </p>
        <nav aria-label="Posts on this page" className="col-span-4 sm:col-span-8 lg:col-span-6 lg:col-start-7">
          <LabelRule className="mb-2">On this page</LabelRule>
          <ul className="grid sm:grid-cols-2 sm:gap-x-8">
            {blogPosts.map((post) => (
              <li key={post.slug} className="border-b border-line">
                <a
                  href={`#${post.slug}`}
                  className="group flex min-h-11 items-center justify-between gap-3 py-2 text-[0.9375rem] text-ink"
                >
                  {post.shortTitle}
                  <ArrowDown
                    size={14}
                    aria-hidden
                    className="shrink-0 text-muted transition-transform duration-200 group-hover:translate-y-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Blog entries: sticky meta/title column on the left, prose on the right */}
      <div className="mt-[var(--section-pad)] border-b border-line">
        {blogPosts.map((post, i) => (
          <article
            key={post.slug}
            id={post.slug}
            aria-labelledby={`${post.slug}-title`}
            className="grid-12 scroll-mt-28 gap-y-6 border-t border-line py-10 sm:py-14"
            data-reveal
          >
            <div className="col-span-4 sm:col-span-8 lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  <span className="text-ink">{post.tag}</span>{" "}
                  <span aria-hidden className="text-line-strong">/</span>{" "}
                  <time dateTime={post.dateIso}>{post.date}</time>
                </p>
                <h2
                  id={`${post.slug}-title`}
                  className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.75rem]"
                >
                  {post.title}
                </h2>
                <p className="mt-3 max-w-[36ch] text-[0.9375rem] leading-[1.65] text-muted">{post.summary}</p>
                <p className={`${caption} mt-4`}>{post.readTime}</p>
                {post.relatedLink && (
                  <div className="mt-3">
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
            </div>

            <div className="col-span-4 sm:col-span-8 lg:col-span-7 lg:col-start-6">
              <LabelRule className="mb-5">Entry 0{i + 1}</LabelRule>
              <div className="space-y-5">
                {post.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={`${body} leading-[1.75] text-ink`}>
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-7 border-l border-line-strong pl-5">
                <p className={caption}>Takeaway</p>
                <p className="mt-2 max-w-[60ch] text-[0.9375rem] leading-[1.65] text-muted">{post.takeaway}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Close: a tick-ended rule and a way to get in touch (same as About and Services). */}
      <div className="mt-[var(--section-pad)]" data-reveal>
        <div aria-hidden className="flex items-center">
          <span className="h-2 w-px bg-line-strong" />
          <span className="h-px flex-1 bg-line" />
          <span className="h-2 w-px bg-line-strong" />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <p className="text-lg font-medium text-ink">Have a story to share, or want to connect?</p>
          <Link href="/contact" className={textLink}>
            Let’s talk
            <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
