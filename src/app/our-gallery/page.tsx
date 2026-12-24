import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { GalleryGrid } from "@/components/gallery-grid";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our Gallery",
  description:
    "Photos of classrooms, science and computer labs, activities, cultural days, Christmas parties and campus life at Stanfield Comprehensive Academy, Benin City.",
  path: "/our-gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Our Gallery", path: "/our-gallery" }])} />
      <PageHero
        title="See Our Photo Gallery!"
        eyebrow="Our Gallery"
        intro="A collection of activities and events for our children beyond the classroom."
        image="christmas-4"
        position="50% 55%"
        crumbs={[]}
      />
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
        <GalleryGrid />
      </section>
      <CtaBand />
    </>
  );
}
