import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { EventCard } from "@/components/cards";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { CtaBand } from "@/components/cta-band";
import { events } from "@/lib/content";
import { photo, teamText } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Events",
  description:
    "School events at Stanfield Comprehensive Academy, Benin City: Movie Date with Classmates, Historic Day and more celebrations for pupils, parents and staff.",
  path: "/event",
});

export default function EventsPage() {
  const sorted = [...events].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Events", path: "/event" }])} />
      <PageHero title="Events" eyebrow="School calendar" intro="Celebrations, festivals and special days that bring our school community together." image="culture-parade" position="50% 40%" />

      <section className="mx-auto max-w-5xl px-6 py-24">
        <ul className="space-y-6">
          {sorted.map((e, i) => (
            <Reveal as="li" key={e.slug} delay={i * 100}>
              <EventCard event={e} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="bg-navy-950 py-28 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src={photo("lab-group")} alt="Students gathered around the skeleton model with their teacher" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow tone="light">Our people</Eyebrow>
            <h2 className="font-display mt-5 text-4xl md:text-6xl">
              Our Team and <span className="italic text-gold-300">Experience</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">{teamText}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
