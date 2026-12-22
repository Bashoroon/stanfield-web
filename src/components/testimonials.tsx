"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/site";

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export function Testimonials() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const n = testimonials.length;

  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), 8000);
    return () => clearTimeout(t);
  }, [i, hold, n]);

  const t = testimonials[i];

  return (
    <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="relative mt-8 min-h-[22rem] sm:min-h-[18rem] md:min-h-[16rem]">
        <Quote className="absolute -left-3 -top-14 size-16 text-gold-500/25" aria-hidden="true" />
        {testimonials.map((item, k) => (
          <figure
            key={item.name}
            aria-hidden={k !== i}
            className={`absolute inset-0 transition-all duration-700 ${k === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
          >
            <blockquote className="font-display relative text-2xl leading-snug text-navy-900 md:text-[2rem]">“{item.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="font-display grid size-14 place-items-center rounded-full bg-navy-900 text-lg text-gold-300">{initials(item.name)}</span>
              <span>
                <span className="block font-bold text-navy-900">{item.name}</span>
                <span className="text-sm text-ink/60">{item.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-10 flex items-center gap-4">
        <button type="button" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full border border-navy-900/20 text-navy-900 transition hover:bg-navy-900 hover:text-white">
          <ChevronLeft className="size-5" />
        </button>
        <button type="button" onClick={() => setI((i + 1) % n)} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full bg-navy-900 text-white transition hover:bg-navy-700">
          <ChevronRight className="size-5" />
        </button>
        <div className="ml-2 flex gap-2" aria-hidden="true">
          {testimonials.map((x, k) => (
            <span key={x.name} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? "w-10 bg-gold-500" : "w-3 bg-navy-900/20"}`} />
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Testimonial {i + 1} of {n}, from {t.name}
        </p>
      </div>
    </div>
  );
}
