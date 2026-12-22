import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { GalleryGrid } from "@/components/gallery-grid";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Our Gallery",
  description: "Photos of classrooms, activities, events and campus life at Stanfield Comprehensive Academy.",
};

export default function GalleryPage() {
  return (
    <>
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
