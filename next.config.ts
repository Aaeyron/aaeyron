import type { NextConfig } from "next";

// The three early school projects no longer have case study pages.
const removedCaseStudies = ["library-management-system", "janas-boutique", "flashmind"];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // There's no About page; send old /about links to Experience. Temporary (307), so browsers
      // don't cache it in case an About page comes back.
      { source: "/about", destination: "/experience", permanent: false },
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
