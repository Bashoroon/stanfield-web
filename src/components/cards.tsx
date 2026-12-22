import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { formatDate, type Post, type SchoolEvent } from "@/lib/content";
import { photo } from "@/lib/site";

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_20px_50px_-30px_rgba(7,19,40,0.35)] ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(7,19,40,0.5)]">
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={photo(post.image, featured ? "lg" : "sm")}
          alt=""
          fill
          sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-navy-900 backdrop-blur">
          {post.categories[0]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-ink/55">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · By {post.author}
        </p>
        <h3 className={`font-display mt-3 leading-tight text-navy-900 ${featured ? "text-3xl md:text-4xl" : "text-2xl"}`}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 leading-relaxed text-ink/70">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-navy-700">
          Read more <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

export function EventCard({ event }: { event: SchoolEvent }) {
  const day = formatDate(event.date, { day: "2-digit" });
  const month = formatDate(event.date, { month: "short" });
  const year = formatDate(event.date, { year: "numeric" });
  return (
    <article className="group relative grid overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(7,19,40,0.45)] sm:grid-cols-[minmax(0,15rem)_1fr]">
      <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto">
        <Image src={photo(event.image, "sm")} alt="" fill sizes="(min-width: 640px) 15rem, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute left-4 top-4 rounded-2xl bg-white px-3 py-2 text-center shadow-lg">
          <p className="font-display text-3xl leading-none text-navy-900">{day}</p>
          <p className="text-xs font-bold uppercase tracking-wider text-gold-600">{month}</p>
        </div>
      </div>
      <div className="flex flex-col p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-600">{year}{event.venue ? ` · ${event.venue}` : ""}</p>
        <h3 className="font-display mt-2 text-3xl leading-tight text-navy-900">
          <Link href={`/event/${event.slug}`} className="after:absolute after:inset-0">
            {event.title}
          </Link>
        </h3>
        <ul className="mt-4 space-y-2 text-sm text-ink/70">
          <li className="flex items-center gap-2">
            <Clock className="size-4 text-gold-600" aria-hidden="true" /> {event.time}
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="size-4 text-gold-600" aria-hidden="true" /> {event.address}
          </li>
        </ul>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-navy-700">
          Event details <ArrowUpRight className="size-4 transition group-hover:rotate-45" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
