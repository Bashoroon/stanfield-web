import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Ban, Shirt } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { FaqList } from "@/components/faq";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import { admissionFaqs, dressCode, dressCodeFaqs, generalFaqs, photo } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "FAQs: Admission, Dress Code & School Hours",
  description:
    "Answers for parents: admission and entrance examination, weekly dress code, school hours (7:45am–3pm), curriculum, meals, safety and transport at Stanfield Comprehensive Academy.",
  path: "/faqs",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    ...admissionFaqs,
    { q: "What are the dress codes for the week?", a: dressCode.map((d) => `${d.day}: ${d.wear}`).join(" ") },
    ...dressCodeFaqs,
    ...generalFaqs,
  ].map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={[faqSchema, breadcrumbSchema([{ name: "FAQs", path: "/faqs" }])]} />
      <PageHero title="FAQs" eyebrow="Questions & answers" intro="Everything parents usually ask about admission, uniforms and school life." image="uniform-hall" position="50% 25%" />

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[1fr_2fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>Admission Process</Eyebrow>
          <h2 className="font-display mt-5 text-4xl text-navy-900 md:text-5xl">Joining Stanfield</h2>
          <div className="relative mt-8 hidden aspect-[4/5] overflow-hidden rounded-[2rem] lg:block">
            <Image src={photo("smile")} alt="A smiling Stanfield pupil" fill sizes="30vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <FaqList items={admissionFaqs} />
        </Reveal>
      </section>

      <section className="grain bg-navy-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <Eyebrow tone="light">Dress Code</Eyebrow>
            <h2 className="font-display mt-5 text-4xl md:text-6xl">
              What are the dress code for <span className="italic text-gold-300">the week?</span>
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {dressCode.map((d, i) => (
              <Reveal as="li" key={d.day} delay={i * 90} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-7 backdrop-blur">
                <Shirt className="size-7 text-gold-400" aria-hidden="true" />
                <h3 className="font-display mt-5 text-2xl text-gold-300">{d.day}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{d.wear}</p>
              </Reveal>
            ))}
          </ol>
          {dressCodeFaqs.map((f) => (
            <Reveal key={f.q} className="mt-6 flex items-start gap-4 rounded-[1.75rem] bg-rose/15 p-7 ring-1 ring-rose/30">
              <Ban className="mt-1 size-6 shrink-0 text-rose" aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl">{f.q}</h3>
                <p className="mt-2 text-white/75">{f.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <Eyebrow>General</Eyebrow>
          <h2 className="font-display mt-5 text-4xl text-navy-900 md:text-5xl">Frequently Asked Questions</h2>
          <p className="mt-6 text-ink/65">
            Still have a question?{" "}
            <Link href="/contact-us" className="font-bold text-navy-700 underline decoration-gold-500 underline-offset-4">
              Contact us
            </Link>
            .
          </p>
        </Reveal>
        <Reveal delay={100}>
          <FaqList items={generalFaqs} />
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
