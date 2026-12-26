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

/**
 * /blog/[slug]: full reading view for one blog entry, opened from "Read full story" on /blog.
 * Open layout (no cards), same building blocks as /certificates/[id] and /projects/tactilelens.
 * Not in the nav, so the navbar keeps Blog active (isActivePath matches /blog/*).
 */
export default async function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = blogPosts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const post = blogPosts[index];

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
            Entry 0{index + 1} <span aria-hidden>·</span> <time dateTime={post.dateIso}>{post.date}</time>{" "}
            <span aria-hidden>·</span> {post.readTime}
          </p>
          <p className="enter mt-6 text-lg leading-[1.7] text-muted sm:text-xl" style={enterStyle(3)}>
            {post.summary}
          </p>
        </header>

        <div className="border-t border-line pt-8" data-reveal>
          <div className="mx-auto max-w-[65ch]">
            <div className="space-y-6">
              {post.paragraphs.map((paragraph) => (
                <p key={paragraph} className={`${body} leading-[1.75] text-ink`}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 border-l border-line-strong pl-5">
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
        </div>
      </article>

      <div className="mt-[var(--block-gap)] border-t border-line pt-6">
        <BackLink />
      </div>
    </div>
  );
}
