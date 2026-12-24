"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { heroSlides, photo, site } from "@/lib/site";

const DURATION = 7000;
const pad = (n: number) => String(n).padStart(2, "0");

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = heroSlides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const vis = () => setPageHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const paused = hovered || userPaused || pageHidden;
  const autoplay = !reduced;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Life at Stanfield"
      className={`relative isolate h-[100svh] min-h-[680px] overflow-hidden bg-navy-950 text-white ${paused ? "hero-paused" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const start = touch.current;
        touch.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)();
      }}
    >
      <h1 className="sr-only">
        {site.name}: Nursery, Primary and Secondary School in Benin City, Edo State
      </h1>
      {heroSlides.map((slide, i) => {
        const active = i === index;
        const words = slide.title.split(" ");
        return (
          <div
            key={slide.title}
            className="hero-slide absolute inset-0"
            data-active={active}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${slide.title}`}
            aria-hidden={!active}
            inert={!active}
          >
            <Image
              src={photo(slide.image)}
              alt={slide.alt}
              fill
              sizes="100vw"
              preload={i === 0}
              loading={i === 0 ? "eager" : "lazy"}
              className="object-cover"
              style={{ objectPosition: slide.position }}
            />
            {/* Readability + mood */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/60 to-navy-950/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/10 to-navy-950/40" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(201,164,92,0.22),transparent_55%)]" />

            <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 pb-44 pt-36 md:pb-48">
              <p className="hero-fade mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-gold-300" style={{ transitionDelay: "200ms" }}>
                <span className="h-px w-10 bg-gold-400" aria-hidden="true" />
                {slide.eyebrow}
              </p>
              <h2 className="font-display max-w-4xl text-[clamp(2.6rem,6vw,5.75rem)] font-medium leading-[0.95] tracking-tight">
                {words.map((w, wi) => (
                  <span key={wi} className="hero-line mr-[0.22em]">
                    <span style={{ transitionDelay: `${300 + wi * 90}ms` }} className={wi === words.length - 1 ? "italic text-gold-300" : ""}>
                      {w}
                    </span>
                  </span>
                ))}
              </h2>
              <p
                className="hero-fade mt-7 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl"
                style={{ transitionDelay: `${450 + words.length * 90}ms` }}
              >
                {slide.text}
              </p>
              <div className="hero-fade mt-10 flex flex-wrap gap-4" style={{ transitionDelay: `${600 + words.length * 90}ms` }}>
                <Link
                  href="/about-us"
                  className="group inline-flex items-center gap-3 rounded-full bg-gold-500 px-7 py-4 font-bold text-navy-950 shadow-2xl shadow-gold-500/25 transition hover:-translate-y-0.5 hover:bg-gold-400"
                >
                  Discover More
                  <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-semibold backdrop-blur-md transition hover:border-white hover:bg-white hover:text-navy-950"
                >
                  Make Enquiries
                </Link>
              </div>
            </div>
          </div>
        );
      })}

      {/* Motto seal */}
      <div className="pointer-events-none absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 xl:block" aria-hidden="true">
        <div className="relative size-48">
          <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow">
            <defs>
              <path id="seal-circle" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text className="fill-gold-300 text-[13px] font-bold uppercase tracking-[0.32em]">
              <textPath href="#seal-circle">Big Thinking • Towards Greater Achievement •</textPath>
            </text>
          </svg>
          <div className="absolute inset-9 grid place-items-center rounded-full bg-white/95 shadow-2xl">
            <Image src="/images/brand/crest.png" alt="" width={435} height={574} className="h-20 w-auto" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto max-w-7xl px-6 pb-8">
          <div className="mb-6 flex items-end justify-between gap-6">
            <p className="font-display text-white/90" aria-live="polite">
              <span className="text-5xl md:text-6xl">{pad(index + 1)}</span>
              <span className="ml-2 text-lg text-white/40">/ {pad(count)}</span>
              <span className="sr-only">: {heroSlides[index].title}</span>
            </p>
            <div className="flex gap-2">
              {autoplay && (
                <button
                  type="button"
                  onClick={() => setUserPaused((v) => !v)}
                  aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                  className="grid size-12 place-items-center rounded-full border border-white/25 bg-white/5 backdrop-blur transition hover:bg-white hover:text-navy-950"
                >
                  {userPaused ? <Play className="size-4" /> : <Pause className="size-4" />}
                </button>
              )}
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="grid size-12 place-items-center rounded-full border border-white/25 bg-white/5 backdrop-blur transition hover:bg-white hover:text-navy-950"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="grid size-12 place-items-center rounded-full bg-gold-500 text-navy-950 transition hover:bg-gold-400"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>

          <ol className="grid grid-cols-5 gap-3 md:gap-5">
            {heroSlides.map((slide, i) => {
              const active = i === index;
              return (
                <li key={slide.title}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Go to slide ${i + 1}: ${slide.title}`}
                    aria-current={active ? "true" : undefined}
                    className="group block w-full text-left"
                  >
                    <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/20">
                      {active && autoplay ? (
                        <span
                          key={index}
                          className="hero-progress absolute inset-0 rounded-full bg-gold-400"
                          style={{ "--dur": `${DURATION}ms` } as CSSProperties}
                          onAnimationEnd={next}
                        />
                      ) : (
                        <span className={`absolute inset-0 rounded-full bg-gold-400 transition-transform duration-500 ${active ? "" : "origin-left scale-x-0 group-hover:scale-x-100 group-hover:bg-white/50"}`} />
                      )}
                    </span>
                    <span className="mt-3 hidden items-baseline gap-2 md:flex">
                      <span className={`text-xs font-bold ${active ? "text-gold-300" : "text-white/40"}`}>{pad(i + 1)}</span>
                      <span className={`truncate text-sm transition ${active ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
                        {slide.eyebrow}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

    </section>
  );
}
