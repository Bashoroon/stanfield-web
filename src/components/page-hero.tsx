import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { photo } from "@/lib/site";

type Props = {
  title: string;
  eyebrow?: string;
  intro?: string;
  image: string;
  position?: string;
  crumbs?: { label: string; href?: string }[];
};

/** Full-bleed banner used at the top of every inner page. */
export function PageHero({ title, eyebrow, intro, image, position = "50% 40%", crumbs = [] }: Props) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs, { label: title }];
  return (
    <section className="relative isolate flex min-h-[62svh] items-end overflow-hidden bg-navy-950 text-white">
      <Image
        src={photo(image)}
        alt=""
        fill
        preload
        sizes="100vw"
        className="animate-[heroZoom_14s_ease-out_both] object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-40 md:pb-20">
        <nav aria-label="Breadcrumb" className="animate-[fadeUp_.8s_both]">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/60">
            {trail.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-gold-300">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-gold-300">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && (
          <p className="mt-8 animate-[fadeUp_.8s_.1s_both] text-xs font-bold uppercase tracking-[0.3em] text-gold-400">{eyebrow}</p>
        )}
        <h1 className="font-display mt-4 max-w-4xl animate-[fadeUp_.9s_.15s_both] text-[clamp(2.75rem,7vw,6rem)] font-medium leading-[0.95]">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-2xl animate-[fadeUp_.9s_.3s_both] text-lg leading-relaxed text-white/75">{intro}</p>}
      </div>
    </section>
  );
}
