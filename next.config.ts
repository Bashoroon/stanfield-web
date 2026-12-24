import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Cache Components are not fully supported by OpenNext on Cloudflare yet, and this
  // site is entirely static content, so it uses classic static generation.
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Photos are pre-optimised to WebP at build-asset time (public/images),
  // so Next's runtime optimiser (and a Cloudflare Images binding) isn't needed.
  images: { unoptimized: true },
  // The *.workers.dev address is a preview: keep it out of search results so it
  // never competes with stanfieldschool.com (canonical URLs point there too).
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*)\\.workers\\.dev" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  // Keep links from the old WordPress site working.
  async redirects() {
    return [
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/gallery", destination: "/our-gallery", permanent: true },
      { source: "/classes", destination: "/about-us#programmes", permanent: true },
      { source: "/events", destination: "/event", permanent: true },
      { source: "/event/stanfest-splendor", destination: "/event/historic-day", permanent: true },
      { source: "/event/graduation-day", destination: "/event", permanent: true },
      {
        source: "/fun-science-experiments-for-curious-minds-at-stanfield-comprehensive-academy",
        destination: "/blog/fun-science-experiments-for-curious-minds",
        permanent: true,
      },
      { source: "/adventures-in-outdoor-playtime", destination: "/blog/adventures-in-outdoor-playtime", permanent: true },
      { source: "/creative-crafts-for-curious-kids", destination: "/blog/creative-crafts-for-curious-kids", permanent: true },
      {
        source: "/virtual-learning-tools-transform-early-education",
        destination: "/blog/virtual-learning-tools-transform-early-education",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
