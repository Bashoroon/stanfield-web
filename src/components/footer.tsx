import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { socialIcon } from "./social-icons";

const aboutLinks = [
  { label: "FAQs", href: "/faqs" },
  { label: "Our Vision", href: "/about-us#vision" },
  { label: "Our Team", href: "/about-us#team" },
  { label: "Our Gallery", href: "/our-gallery" },
  { label: "Events", href: "/event" },
  { label: "Blog", href: "/blog" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 size-[36rem] rounded-full bg-navy-700/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-0 size-96 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-20">
        {/* Motto band */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-14 md:flex-row md:items-end">
          <p className="font-display max-w-3xl text-4xl leading-[1.05] text-white md:text-6xl">
            Big Thinking <span className="italic text-gold-400">Towards</span> Greater Achievement.
          </p>
          <Link
            href="/contact-us"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-gold-500/50 px-6 py-3 font-semibold text-gold-300 transition hover:bg-gold-500 hover:text-navy-950"
          >
            Start an admission enquiry
            <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/images/brand/crest.png" alt="" width={435} height={574} className="h-16 w-auto" />
              <div>
                <p className="font-display text-2xl text-white">Stanfield</p>
                <p className="text-[0.6rem] font-bold uppercase tracking-[0.32em] text-gold-400">Comprehensive Academy</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm leading-relaxed">
              A nurturing nursery, primary and secondary school in Benin City, where every child is
              given the opportunity to grow, explore, and succeed.
            </p>
            <div className="mt-6 flex gap-3">
              {site.socials.map((s) => {
                const Icon = socialIcon[s.label];
                return (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Stanfield on ${s.label}`}
                    className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition hover:-translate-y-1 hover:border-gold-400 hover:bg-gold-500 hover:text-navy-950"
                  >
                    <Icon className="size-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">About Us</h2>
            <ul className="mt-5 space-y-3">
              {aboutLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">Portals</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <Link href="/contact-us" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
              {site.portals.map((p) => (
                <li key={p.label}>
                  <a href={p.href} className="inline-flex items-center gap-1 transition hover:text-white">
                    {p.label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">Contact Us</h2>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={site.phoneHref} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="break-all hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-center text-sm sm:flex-row sm:text-left">
          <p>© 2026 SCA. All rights reserved</p>
          <p>
            Web Development by{" "}
            <a href="https://lawalx.com.ng" className="text-white hover:text-gold-300">
              LawalX Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
