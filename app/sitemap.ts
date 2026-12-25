import type { MetadataRoute } from "next";
import { blogPosts, certifications, siteUrl } from "@/lib/content";

const pages = ["/", "/about", "/services", "/experience", "/projects", "/stack", "/certificates", "/blog", "/contact"];
/** Pages linked from a section, not from the nav (case studies, certificates, blog posts). */
const detailPages = [
  "/experience/ai-career-copilot",
  "/projects/tactilelens",
  ...certifications.map((c) => `/certificates/${c.id}`),
  ...blogPosts.map((p) => `/blog/${p.slug}`),
];
const legalPages = ["/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({
      url: path === "/" ? siteUrl : `${siteUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...detailPages.map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...legalPages.map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
