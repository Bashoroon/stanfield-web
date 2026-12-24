import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { ContactForm } from "@/components/contact-form";
import { socialIcon } from "@/components/social-icons";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact Us & Admissions",
  description:
    "Admission enquiries: call 07067740286, email support@stanfieldschool.com or visit km 15, Stanfield Way, Okha II, Sapele Road bypass, Benin City. Open Mon–Fri, 8am–5pm.",
  path: "/contact-us",
});

const cards = [
  { icon: MapPin, title: "Our Location", body: site.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`, cta: "Get directions" },
  { icon: Phone, title: "Give Us A Call", body: site.phone, href: site.phoneHref, cta: "Call now" },
  { icon: Mail, title: "Email Us", body: site.email, href: `mailto:${site.email}`, cta: "Send an email" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact Us", path: "/contact-us" }])} />
      <PageHero
        title="Contact Us"
        eyebrow="Ready For Admission"
        intro="We are here to answer your questions and support you! Whether you need information about our programs or enrollment, feel free to reach out using the details below."
        image="reading-together"
        position="50% 30%"
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <a
                href={c.href}
                {...(c.icon === MapPin ? { target: "_blank", rel: "noreferrer" } : {})}
                className="group flex h-full flex-col rounded-[2rem] bg-white p-8 ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-1 hover:bg-navy-900 hover:text-white"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-mint text-navy-900 transition group-hover:bg-gold-500">
                  <c.icon className="size-6" aria-hidden="true" />
                </span>
                <h2 className="font-display mt-6 text-2xl text-navy-900 group-hover:text-white">{c.title}</h2>
                <p className="mt-2 break-words leading-relaxed text-ink/70 group-hover:text-white/75">{c.body}</p>
                <span className="mt-auto pt-6 text-sm font-bold text-gold-600 group-hover:text-gold-300">{c.cta} →</span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <Eyebrow>Make Enquiries</Eyebrow>
            <h2 className="font-display mt-5 text-4xl text-navy-900 md:text-6xl">
              Get in Touch with Us <span className="italic text-gold-600">Today!</span>
            </h2>
            <ul className="mt-8 space-y-4 text-ink/75">
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 text-gold-600" aria-hidden="true" />
                <span>
                  <strong className="text-navy-900">Office hours:</strong> {site.hours}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 text-gold-600" aria-hidden="true" />
                <span>
                  <strong className="text-navy-900">School hours:</strong> {site.schoolHours}
                </span>
              </li>
            </ul>
            <div className="mt-8 flex gap-3">
              {site.socials.map((s) => {
                const Icon = socialIcon[s.label];
                return (
                  <a key={s.href} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid size-12 place-items-center rounded-full bg-navy-900 text-white transition hover:-translate-y-1 hover:bg-gold-500 hover:text-navy-950">
                    <Icon className="size-5" />
                  </a>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={120} className="rounded-[2rem] bg-white p-8 ring-1 ring-navy-900/5 md:p-12">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section aria-label="Map" className="px-4 pb-24 md:px-6">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] ring-1 ring-navy-900/10">
          <iframe
            title="Map showing Stanfield Comprehensive Academy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
            className="h-[28rem] w-full grayscale-[30%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
