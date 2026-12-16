import type { NextConfig } from "next";

// The three early school projects no longer have case study pages.
const removedCaseStudies = ["library-management-system", "janas-boutique", "flashmind"];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The Resources page was removed; send old links home. Temporary (307) in case it returns.
      { source: "/resources", destination: "/", permanent: false },
      // Old school-project case study URLs go to the Projects page (the home section is gone).
      ...removedCaseStudies.map((slug) => ({
        source: `/projects/${slug}`,
        destination: "/projects",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
