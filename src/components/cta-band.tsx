import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { photo, site } from "@/lib/site";
import { socialIcon } from "./social-icons";
import { Reveal } from "./reveal";

/** "Ready For Admission" block shared by several pages. */
export function CtaBand() {
  return (
    <section className="px-4 py-24 md:px-6">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-navy-900 text-white">
        <div className="absolute inset-0 lg:left-1/2">
          <Image src={photo("uniform-trio-1")} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_30%]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 from-35% via-navy-900/90 to-navy-900/20 lg:via-navy-900/80 lg:to-transparent" />
        <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-400">Ready For Admission</p>
            <h2 className="font-display mt-4 text-4xl leading-tight md:text-6xl">
              Get in Touch with Us <span className="italic text-gold-300">Today!</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
              We are here to answer your questions and support you! Whether you need information about our programs or enrollment,
              feel free to reach out using the details below.
            </p>
            <ul className="mt-8 space-y-3 text-white/85">
              <li className="flex gap-3">
                <Phone className="mt-1 size-4 text-gold-400" aria-hidden="true" />
                <a href={site.phoneHref} className="hover:text-gold-300">{site.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 size-4 text-gold-400" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="hover:text-gold-300">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                <span>{site.addressShort}</span>
              </li>
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-3 rounded-full bg-gold-500 px-7 py-4 font-bold text-navy-950 transition hover:bg-gold-400"
              >
                Contact Us <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <div className="flex gap-2">
                {site.socials.map((s) => {
                  const Icon = socialIcon[s.label];
                  return (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="grid size-12 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-navy-950"
                    >
                      <Icon className="size-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
