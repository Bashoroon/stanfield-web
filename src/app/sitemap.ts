import type { MetadataRoute } from "next";
import { events, posts } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about-us", "/our-gallery", "/event", "/blog", "/contact-us", "/faqs"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...events.map((e) => ({ url: `${site.url}/event/${e.slug}` })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
