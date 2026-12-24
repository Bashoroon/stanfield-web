import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, MapPin, Phone, User, Warehouse } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { events, formatDate, getEvent } from "@/lib/content";
import { photo, site } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { abs, breadcrumbSchema, pageMeta } from "@/lib/seo";

/** "2pm" -> "14:00", "11am" -> "11:00" */
function to24h(t: string) {
  const m = t.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/i);
  if (!m) return "00:00";
  let h = Number(m[1]) % 12;
  if (m[3].toLowerCase() === "pm") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2] ?? "00"}`;
}

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/event/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return {};
  return pageMeta({
    title: `${event.title}, ${formatDate(event.date)}`,
    description: `${event.title} at Stanfield Comprehensive Academy, Benin City on ${formatDate(event.date)}, ${event.time}. ${event.summary}`,
    path: `/event/${event.slug}`,
    image: { url: photo(event.image), alt: event.title },
  });
}

export default async function EventPage({ params }: PageProps<"/event/[slug]">) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const details = [
    { icon: CalendarDays, label: "Start day", value: formatDate(event.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) },
    { icon: Clock, label: "Time", value: event.time },
    ...(event.venue ? [{ icon: Warehouse, label: "Venue", value: event.venue }] : []),
    { icon: MapPin, label: "Address", value: event.address },
    { icon: User, label: "Organizer", value: event.organizer },
  ];

  const [startTime, endTime] = event.time.split("–").map((t) => to24h(t.trim()));
  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.summary,
    startDate: `${event.date}T${startTime}:00+01:00`,
    endDate: `${event.date}T${endTime}:00+01:00`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [abs(photo(event.image))],
    url: abs(`/event/${event.slug}`),
    location: {
      "@type": "Place",
      name: site.name,
      address: { "@type": "PostalAddress", streetAddress: "km 15, Stanfield Way, Okha II, Sapele Road bypass", addressLocality: "Benin City", addressRegion: "Edo State", addressCountry: "NG" },
    },
    organizer: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <JsonLd data={[eventSchema, breadcrumbSchema([{ name: "Events", path: "/event" }, { name: event.title, path: `/event/${event.slug}` }])]} />
      <PageHero title={event.title} eyebrow={formatDate(event.date)} image={event.image} crumbs={[{ label: "Events", href: "/event" }]} />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Reveal>
            <p className="font-display text-3xl leading-snug text-navy-900 md:text-4xl">{event.summary}</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
            {event.gallery.map((g, i) => (
              <Reveal key={g} delay={i * 70} className={`relative overflow-hidden rounded-[1.5rem] ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}>
                <Image src={photo(g, i === 0 ? "lg" : "sm")} alt="" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
              </Reveal>
            ))}
          </div>
          <Link href="/event" className="mt-12 inline-flex items-center gap-2 font-bold text-navy-700 hover:text-navy-900">
            <ArrowLeft className="size-4" aria-hidden="true" /> All events
          </Link>
        </div>

        <aside>
          <Reveal className="sticky top-28 rounded-[2rem] bg-navy-900 p-8 text-white md:p-10">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-gold-400">Event details</h2>
            <dl className="mt-6 divide-y divide-white/10">
              {details.map((d) => (
                <div key={d.label} className="flex gap-4 py-4">
                  <d.icon className="mt-0.5 size-5 shrink-0 text-gold-400" aria-hidden="true" />
                  <div>
                    <dt className="text-sm text-white/55">{d.label}</dt>
                    <dd className="font-semibold">{d.value}</dd>
                  </div>
                </div>
              ))}
              <div className="flex gap-4 py-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-gold-400" aria-hidden="true" />
                <div>
                  <dt className="text-sm text-white/55">Phone</dt>
                  <dd>
                    <a href={site.phoneHref} className="font-semibold hover:text-gold-300">{site.phone}</a>
                  </dd>
                </div>
              </div>
            </dl>
            <Link href="/contact-us" className="mt-6 block rounded-full bg-gold-500 px-6 py-4 text-center font-bold text-navy-950 transition hover:bg-gold-400">
              Ask about this event
            </Link>
          </Reveal>
        </aside>
      </section>

      <CtaBand />
    </>
  );
}
