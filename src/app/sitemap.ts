import type { MetadataRoute } from "next";
import { events, posts } from "@/lib/content";
import { photo, site } from "@/lib/site";
import gallery from "@/lib/gallery.json";

const url = (path: string) => `${site.url}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date();
  const pages: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly"; images?: string[] }[] = [
    { path: "", priority: 1, freq: "weekly", images: ["/og.jpg", photo("turf-play"), photo("lab-skeleton"), photo("little-ones"), photo("lab-coats"), photo("computer-lab")] },
    { path: "/about-us", priority: 0.9, freq: "monthly", images: [photo("secondary-trio"), photo("entrance")] },
    { path: "/contact-us", priority: 0.9, freq: "yearly" },
    { path: "/faqs", priority: 0.8, freq: "monthly" },
    { path: "/our-gallery", priority: 0.7, freq: "monthly", images: gallery.map((g) => photo(g.slug)) },
    { path: "/event", priority: 0.7, freq: "weekly" },
    { path: "/blog", priority: 0.6, freq: "weekly" },
  ];
  return [
    ...pages.map((p) => ({
      url: url(p.path),
      lastModified: updated,
      changeFrequency: p.freq,
      priority: p.priority,
      ...(p.images ? { images: p.images.map(url) } : {}),
    })),
    ...events.map((e) => ({
      url: url(`/event/${e.slug}`),
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [url(photo(e.image))],
    })),
    ...posts.map((p) => ({
      url: url(`/blog/${p.slug}`),
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
      images: [url(photo(p.image))],
    })),
  ];
}
