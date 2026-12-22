"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import gallery from "@/lib/gallery.json";
import { photo } from "@/lib/site";

type Item = (typeof gallery)[number];
const categories = ["All", "Campus", "Classroom", "Activities", "Events", "Facilities"] as const;

export function GalleryGrid({ only }: { only?: string[] }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items: Item[] = only
    ? only.flatMap((slug) => gallery.filter((g) => g.slug === slug))
    : filter === "All"
      ? gallery
      : gallery.filter((g) => g.category === filter);

  const show = useCallback((i: number) => {
    setOpen(i);
    dialogRef.current?.showModal();
  }, []);
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback((d: number) => setOpen((v) => (v === null ? v : (v + d + items.length) % items.length)), [items.length]);

  // Close the lightbox if this route is hidden by a navigation.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open !== null ? items[open] : null;

  return (
    <>
      {!only && (
        <div role="toolbar" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                filter === c ? "bg-navy-900 text-white shadow-lg shadow-navy-900/20" : "bg-white text-navy-900 ring-1 ring-navy-900/10 hover:ring-navy-900/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <ul className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
        {items.map((g, i) => (
          <li key={g.slug} className="mb-3 break-inside-avoid md:mb-5">
            <button
              type="button"
              onClick={() => show(i)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-sand md:rounded-3xl"
              aria-label={`View photo: ${g.alt}`}
            >
              <Image
                src={photo(g.slug, "sm")}
                alt={g.alt}
                width={g.w}
                height={g.h}
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-navy-950/80 via-transparent p-4 text-left text-sm font-semibold text-white opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="line-clamp-2">{g.alt}</span>
                <Expand className="size-4 shrink-0" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-label="Photo viewer"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-navy-950/95 p-0 text-white backdrop:bg-navy-950/80 backdrop:backdrop-blur"
      >
        {current && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="flex items-center justify-between px-6 py-4">
              <p className="text-sm text-white/70">
                {open! + 1} / {items.length} · <span className="text-gold-300">{current.category}</span>
              </p>
              <button type="button" onClick={close} aria-label="Close" className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white hover:text-navy-950">
                <X className="size-5" />
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image key={current.slug} src={photo(current.slug)} alt={current.alt} fill sizes="100vw" className="animate-[fadeUp_.4s_both] object-contain p-4 md:p-10" />
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur hover:bg-white hover:text-navy-950">
                <ChevronLeft className="size-6" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-gold-500 text-navy-950 hover:bg-gold-400">
                <ChevronRight className="size-6" />
              </button>
            </div>
            <p className="px-6 pb-6 text-center text-white/80">{current.alt}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
