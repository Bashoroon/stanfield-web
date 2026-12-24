import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Eye, Target } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { FaqList } from "@/components/faq";
import { CtaBand } from "@/components/cta-band";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { generalFaqs, mission, photo, programmes, teamText, timeline, vision } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About Us",
  description:
    "Our vision, mission and story since 2018: Stanfield Comprehensive Academy is a nursery, primary and secondary school in Benin City with qualified tutors and a Montessori-inspired curriculum.",
  path: "/about-us",
});

const teamPhotos = ["lab-lesson", "classroom", "culture-1", "craft-time"];
const galleryStrip = ["christmas-1", "joy", "culture-parade", "party-hall", "science-fair", "christmas-6"];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About Us", path: "/about-us" }])} />
      <PageHero
        title="About Us"
        eyebrow="Stanfield Comprehensive Academy"
        intro="Big Thinking Towards Greater Achievement: a nursery, primary and secondary school in Benin City where every child is known, nurtured and challenged."
        image="secondary-trio"
        position="50% 30%"
      />

      {/* Vision & Mission */}
      <section id="vision" className="scroll-mt-28 mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
          <Reveal className="rounded-[2rem] bg-navy-900 p-10 text-white md:p-14">
            <span className="grid size-14 place-items-center rounded-2xl bg-gold-500 text-navy-950">
              <Eye className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-gold-400">Our Vision</h2>
            <p className="font-display mt-4 text-3xl leading-snug md:text-4xl">{vision}</p>
          </Reveal>
          <Reveal delay={100} className="hidden items-center justify-center lg:flex">
            <Image src="/images/brand/crest.png" alt="The Stanfield crest" width={435} height={574} className="h-56 w-auto drop-shadow-2xl" />
          </Reveal>
          <Reveal delay={200} className="rounded-[2rem] bg-white p-10 ring-1 ring-navy-900/10 md:p-14">
            <span className="grid size-14 place-items-center rounded-2xl bg-mint text-navy-900">
              <Target className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-gold-600">Our Mission</h2>
            <p className="font-display mt-4 text-3xl leading-snug text-navy-900 md:text-4xl">{mission}</p>
          </Reveal>
        </div>
      </section>

      {/* Story / timeline */}
      <section className="grain bg-sand py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="font-display mt-5 text-5xl text-navy-900 md:text-6xl">
              Growing with <span className="italic text-gold-600">every</span> family
            </h2>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image src={photo("entrance")} alt="Pupils at the Stanfield school entrance" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_35%]" />
            </div>
          </Reveal>
          <ol className="relative border-l-2 border-gold-500/40 pl-10">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={i * 120} className="relative pb-16 last:pb-0">
                <span className="absolute -left-[3.1rem] top-2 grid size-5 place-items-center rounded-full bg-gold-500 ring-8 ring-sand" aria-hidden="true" />
                <p className="font-display text-7xl text-navy-900 md:text-8xl">{t.year}</p>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/70">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="scroll-mt-28 mx-auto max-w-7xl px-6 py-28">
        <Reveal className="max-w-3xl">
          <Eyebrow>Programmes</Eyebrow>
          <h2 className="font-display mt-5 text-4xl text-navy-900 md:text-6xl">
            Learning that <span className="italic text-gold-600">lights up</span> young minds
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {programmes.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120}>
              <Link href="/event" className="group relative block aspect-[16/11] overflow-hidden rounded-[2rem]">
                <Image src={photo(p.image)} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                  <p className="font-display text-gold-300">0{i + 1}</p>
                  <h3 className="font-display mt-1 text-3xl md:text-4xl">{p.title}</h3>
                  <p className="mt-3 max-w-md text-white/75">{p.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-300">
                    View More <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section id="team" className="scroll-mt-28 bg-navy-950 py-28 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <Reveal>
            <Eyebrow tone="light">Meet Our Leadership</Eyebrow>
            <h2 className="font-display mt-5 text-4xl md:text-6xl">
              Our Team and <span className="italic text-gold-300">Experience</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">{teamText}</p>
            <ul className="mt-10 flex flex-wrap gap-3">
              {["Teachers", "Leadership", "Thought Leaders"].map((t) => (
                <li key={t} className="rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white/85">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {teamPhotos.map((p, i) => (
              <Reveal key={p} delay={i * 90} className={`relative aspect-square overflow-hidden rounded-[1.75rem] ${i % 2 ? "translate-y-8" : ""}`}>
                <Image src={photo(p, "sm")} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Events photo strip */}
      <section className="py-28">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 md:flex-row md:items-end">
          <Reveal>
            <Eyebrow>Gallery</Eyebrow>
            <h2 className="font-display mt-5 text-4xl text-navy-900 md:text-6xl">
              See Our Events <span className="italic text-gold-600">Photo Gallery!</span>
            </h2>
          </Reveal>
          <Link href="/our-gallery" className="group inline-flex items-center gap-2 font-bold text-navy-700">
            View All <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 px-3 md:grid-cols-3 md:gap-4 md:px-6 lg:grid-cols-6">
          {galleryStrip.map((g, i) => (
            <Reveal key={g} delay={i * 60} className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image src={photo(g, "sm")} alt="" fill sizes="(min-width: 1024px) 16vw, 50vw" className="object-cover transition duration-700 hover:scale-110" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="grain bg-mint/40 py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <Eyebrow>FAQs</Eyebrow>
            <h2 className="font-display mt-5 text-4xl text-navy-900 md:text-5xl">Frequently Asked Questions</h2>
            <Link href="/faqs" className="group mt-8 inline-flex items-center gap-2 font-bold text-navy-700">
              Admissions & dress code FAQs <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <FaqList items={generalFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
