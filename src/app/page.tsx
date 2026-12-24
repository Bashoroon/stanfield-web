import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, Star } from "lucide-react";
import { HeroCarousel } from "@/components/hero-carousel";
import { Reveal } from "@/components/reveal";
import { Eyebrow } from "@/components/eyebrow";
import { Counter } from "@/components/counter";
import { Testimonials } from "@/components/testimonials";
import { GalleryGrid } from "@/components/gallery-grid";
import { PostCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { Newsletter } from "@/components/newsletter";
import { featureIcon } from "@/components/icons";
import { events, formatDate, posts } from "@/lib/content";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { care, environment, highlights, photo, pillars, stats, testimonialsIntro } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "BIG THINKING TOWARDS GREATER ACHIEVEMENT | STANFIELD COMPREHENSIVE ACADEMY",
  absoluteTitle: true,
  description:
    "Stanfield Comprehensive Academy is a nursery, primary and secondary school in Okha, Benin City, Edo State, with caring teachers, science and computer labs, and a Montessori-inspired curriculum. Admissions open.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <HeroCarousel />

      {/* Pillars marquee */}
      <section aria-label="What we stand for" className="overflow-hidden border-y border-gold-500/20 bg-navy-900 py-5 text-gold-300">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap motion-reduce:animate-none">
          {[...pillars, ...pillars, ...pillars, ...pillars].map((p, i) => (
            <span key={i} className="font-display flex items-center gap-10 text-2xl italic md:text-3xl" aria-hidden={i >= pillars.length}>
              {p}
              <Star className="size-4 fill-gold-500 text-gold-500" aria-hidden="true" />
            </span>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => {
            const Icon = featureIcon[h.icon];
            return (
              <Reveal key={h.title} delay={i * 90}>
                <div className="group h-full rounded-[1.75rem] bg-white p-8 ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-1.5 hover:bg-navy-900 hover:shadow-2xl hover:shadow-navy-900/20">
                  <span className="grid size-14 place-items-center rounded-2xl bg-mint text-navy-900 transition duration-500 group-hover:rotate-6 group-hover:bg-gold-500">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h2 className="font-display mt-6 text-2xl text-navy-900 transition group-hover:text-white">{h.title}</h2>
                  <p className="mt-2 leading-relaxed text-ink/65 transition group-hover:text-white/70">{h.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 pb-28 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="grid grid-cols-5 grid-rows-6 gap-4" style={{ height: "min(40rem, 120vw)" }}>
            <div className="relative col-span-3 row-span-4 overflow-hidden rounded-[2rem]">
              <Image src={photo("uniform-girls")} alt="Stanfield pupils in uniform" fill sizes="(min-width: 1024px) 30vw, 60vw" className="object-cover" />
            </div>
            <div className="relative col-span-2 row-span-3 overflow-hidden rounded-[2rem]">
              <Image src={photo("water-play", "sm")} alt="Children exploring water play" fill sizes="20vw" className="object-cover" />
            </div>
            <div className="relative col-span-2 row-span-3 overflow-hidden rounded-[2rem]">
              <Image src={photo("lab-lesson", "sm")} alt="A science lesson in the lab" fill sizes="20vw" className="object-cover" />
            </div>
            <div className="relative col-span-3 row-span-2 overflow-hidden rounded-[2rem]">
              <Image src={photo("christmas-4", "sm")} alt="The whole school at the Christmas party" fill sizes="30vw" className="object-cover" />
            </div>
          </div>
          <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-4 rounded-full bg-gold-500 py-3 pl-3 pr-7 shadow-2xl shadow-gold-600/30 sm:left-auto sm:right-8 sm:translate-x-0">
            <span className="font-display grid size-14 place-items-center rounded-full bg-navy-900 text-base text-gold-300">2018</span>
            <span className="text-sm font-bold leading-tight text-navy-950">
              Nurturing
              <br />
              since
            </span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <Eyebrow>Welcome to Stanfield</Eyebrow>
          <h2 className="font-display mt-5 text-4xl leading-[1.05] text-navy-900 md:text-6xl">
            We are passionate about <span className="italic text-gold-600">education</span> and lifelong learning.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/70">
            At Stanfield Comprehensive Academy, we believe that every child deserves the opportunity to grow, explore, and succeed.
            Our innovative approach to education ensures that students of all ages, from toddlers to young learners, are inspired to
            reach their full potential in a supportive and nurturing environment.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {pillars.map((p) => (
              <li key={p} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-900 ring-1 ring-navy-900/10">
                {p}
              </li>
            ))}
          </ul>
          <Link href="/about-us" className="group mt-10 inline-flex items-center gap-3 rounded-full bg-navy-900 px-7 py-4 font-bold text-white transition hover:bg-navy-700">
            Discover More <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>

      {/* Upcoming activities */}
      <section className="relative overflow-hidden bg-navy-950 py-28 text-white">
        <div aria-hidden="true" className="absolute -right-40 -top-40 size-[40rem] rounded-full bg-navy-700/40 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <Eyebrow tone="light">School calendar</Eyebrow>
              <h2 className="font-display mt-5 text-5xl md:text-7xl">
                Upcoming <span className="italic text-gold-300">Activities</span>
              </h2>
            </Reveal>
            <Link href="/event" className="group inline-flex items-center gap-2 font-semibold text-gold-300 hover:text-gold-400">
              View all events <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-14 grid gap-5 md:grid-cols-2">
            {events.map((e, i) => (
              <Reveal as="li" key={e.slug} delay={i * 100}>
                <Link href={`/event/${e.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] md:aspect-[4/3]">
                  <Image src={photo(e.image)} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
                  <div className="absolute left-6 top-6 rounded-2xl bg-white px-4 py-3 text-center text-navy-900">
                    <p className="font-display text-4xl leading-none">{formatDate(e.date, { day: "2-digit" })}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-gold-600">
                      {formatDate(e.date, { month: "short", year: "numeric" })}
                    </p>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <h3 className="font-display text-3xl">{e.title}</h3>
                    <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/75">
                      {e.venue && (
                        <span className="flex items-center gap-1.5">
                          <CalendarDays className="size-4 text-gold-400" aria-hidden="true" /> {e.venue}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Clock className="size-4 text-gold-400" aria-hidden="true" /> {e.time}
                      </span>
                    </p>
                  </div>
                  <span className="absolute right-6 top-6 grid size-12 place-items-center rounded-full bg-gold-500 text-navy-950 opacity-0 transition duration-500 group-hover:rotate-45 group-hover:opacity-100">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Early childhood */}
      <section className="grain bg-mint/50 py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <Eyebrow>Our belief</Eyebrow>
            <h2 className="font-display mt-5 text-4xl leading-[1.05] text-navy-900 md:text-6xl">
              We believe that early childhood is the <span className="italic text-gold-600">foundation</span> of lifelong learning.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/70">
              At Stanfield Comprehensive Academy, we are dedicated to empowering every child with the tools to grow, explore, and
              excel. Through our innovative educational approach, we inspire learners of all ages—nurturing their potential and
              fostering a supportive environment where they thrive academically, socially, and emotionally.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {care.map((c, i) => {
                const Icon = featureIcon[c.icon];
                return (
                  <Reveal key={c.title} delay={i * 80}>
                    <div className="flex h-full gap-4 rounded-3xl bg-white/80 p-5 ring-1 ring-navy-900/5 backdrop-blur">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-gold-300">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-bold text-navy-900">{c.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink/65">{c.text}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={150} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2rem]">
              <Image src={photo("sensory-table")} alt="Pupils at the sensory play table" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -left-4 bottom-10 hidden w-48 overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl sm:block md:-left-12">
              <Image src={photo("beads-2", "sm")} alt="Children working together on a threading activity" width={600} height={800} className="h-auto w-full" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-28 text-white">
        <Image src={photo("christmas-4")} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950 via-navy-950/70 to-navy-950" />
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <h2 className="font-display mx-auto max-w-4xl text-center text-4xl leading-tight md:text-6xl">
              Trusted by Parents, Loved by Kids, <span className="italic text-gold-300">Proven by Success!</span>
            </h2>
          </Reveal>
          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-white/10 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 100} className="flex flex-col-reverse bg-navy-950/60 p-8 text-center backdrop-blur md:p-12">
                <dt className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
                  {s.label}
                  {s.note && <span className="mt-1 block text-xs font-medium normal-case tracking-normal text-white/45">{s.note}</span>}
                </dt>
                <dd className="font-display text-6xl text-gold-300 md:text-7xl">
                  {s.static ? s.value : <Counter value={s.value} suffix={s.suffix} />}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Learning environment */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <Reveal>
              <Eyebrow>Learning Environment</Eyebrow>
              <h2 className="font-display mt-5 text-4xl text-navy-900 md:text-6xl">
                Creating a <span className="italic text-gold-600">Nurturing</span> Space
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-lg leading-relaxed text-ink/70">{environment.text}</p>
            </Reveal>
          </div>
        </div>
        <ul className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 [scrollbar-width:thin] scroll-px-6 xl:px-[max(1.5rem,calc((100vw_-_80rem)/2_+_1.5rem))] xl:scroll-px-[max(1.5rem,calc((100vw_-_80rem)/2_+_1.5rem))]">
          {environment.zones.map((z, i) => (
            <li key={z.name} className="group relative aspect-[3/4] w-[70vw] shrink-0 snap-start overflow-hidden rounded-[2rem] sm:w-[22rem]">
              <Image src={photo(z.image, "sm")} alt="" fill sizes="22rem" className="object-cover transition duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                <h3 className="font-display text-3xl">{z.name}</h3>
                <span className="font-display text-lg text-gold-300">{String(i + 1).padStart(2, "0")}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Testimonials */}
      <section className="grain bg-sand py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <Eyebrow>Testimonials</Eyebrow>
            <h2 className="font-display mt-5 text-5xl text-navy-900 md:text-6xl">
              Our happy <span className="italic text-gold-600">parents</span>
            </h2>
            <p className="mt-6 leading-relaxed text-ink/65">{testimonialsIntro}</p>
          </Reveal>
          <Reveal delay={120} className="lg:pt-8">
            <Testimonials />
          </Reveal>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <Eyebrow>Our Gallery</Eyebrow>
            <h2 className="font-display mt-5 text-4xl text-navy-900 md:text-6xl">
              Moments from <span className="italic text-gold-600">Stanfield</span>
            </h2>
          </Reveal>
          <Link href="/our-gallery" className="group inline-flex items-center gap-2 font-bold text-navy-700">
            See the full gallery <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
          </Link>
        </div>
        <GalleryGrid only={["lab-coats", "christmas-4", "culture-2", "joy", "little-ones", "science-fair", "play-class", "computer-lab", "culture-parade", "uniform-girls", "turf-play", "christmas-3"]} />
      </section>

      {/* Latest news */}
      <section className="bg-white py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <Eyebrow>Blog</Eyebrow>
              <h2 className="font-display mt-5 text-4xl text-navy-900 md:text-6xl">
                Latest <span className="italic text-gold-600">News</span>
              </h2>
            </Reveal>
            <Link href="/blog" className="group inline-flex items-center gap-2 font-bold text-navy-700">
              Read the blog <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-mint/60 p-8 md:flex-row md:items-center md:p-12">
            <div>
              <h2 className="font-display text-3xl text-navy-900 md:text-4xl">Subscribe to Newsletter</h2>
              <p className="mt-2 text-ink/65">Be the first to hear about events, activities and admissions.</p>
            </div>
            <Newsletter />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
