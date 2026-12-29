"use client";

import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";

function Brand({ solid }: { solid: boolean }) {
  return (
    <Link href="/" className="group relative z-[60] flex items-center gap-3" aria-label={`${site.name}, home`}>
      <Image
        src="/images/brand/crest.png"
        alt=""
        width={435}
        height={574}
        preload
        className="h-12 w-auto drop-shadow-md transition-transform duration-500 group-hover:-rotate-3 md:h-14"
      />
      <span className="leading-none">
        <span
          className={`font-display block text-2xl font-semibold tracking-tight transition-colors md:text-[1.7rem] ${
            solid ? "text-navy-900" : "text-white"
          }`}
        >
          Stanfield
        </span>
        <span
          className={`mt-1 block text-[0.6rem] font-bold uppercase tracking-[0.32em] transition-colors ${
            solid ? "text-gold-600" : "text-gold-300"
          }`}
        >
          Comprehensive Academy
        </span>
      </span>
    </Link>
  );
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopLinks({ solid, pathname }: { solid: boolean; pathname: string | null }) {
  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {nav.map((item) => {
        const active = pathname ? isActive(pathname, item.href) : false;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                solid ? "text-navy-900 hover:bg-navy-900/5" : "text-white/90 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-gold-500 transition-transform duration-500 ${
                  active ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function DesktopLinksWithPath({ solid }: { solid: boolean }) {
  const pathname = usePathname();
  return <DesktopLinks solid={solid} pathname={pathname} />;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when navigating away or when the route is hidden.
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div
        className={`hidden overflow-hidden bg-navy-950 text-white/75 transition-all duration-500 md:block ${
          scrolled ? "max-h-0" : "max-h-12"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <p className="flex items-center gap-6">
            <a href={site.phoneHref} className="flex items-center gap-2 hover:text-gold-300">
              <Phone className="size-3.5" aria-hidden="true" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="hover:text-gold-300">
              {site.email}
            </a>
            <span className="hidden xl:inline">{site.hours}</span>
          </p>
          <p className="flex items-center gap-5">
            {site.portals.map((p) => (
              <a key={p.label} href={p.href} className="inline-flex items-center gap-1 hover:text-gold-300">
                {p.label} <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            ))}
          </p>
        </div>
      </div>

      <nav
        aria-label="Main"
        className={`transition-all duration-500 ${
          solid
            ? "border-b border-navy-900/10 bg-cream/85 shadow-[0_10px_30px_-20px_rgba(7,19,40,0.5)] backdrop-blur-xl"
            : "bg-gradient-to-b from-navy-950/60 to-transparent"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 ${
            solid ? "py-2.5" : "py-4"
          }`}
        >
          <Brand solid={solid} />

          <Suspense fallback={<DesktopLinks solid={solid} pathname={null} />}>
            <DesktopLinksWithPath solid={solid} />
          </Suspense>

          <div className="flex items-center gap-3">
            <Link
              href="/contact-us"
              className="hidden items-center gap-2 rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 shadow-lg shadow-gold-600/20 transition hover:-translate-y-0.5 hover:bg-gold-400 sm:inline-flex"
            >
              Make Enquiries <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`relative z-[60] grid size-11 place-items-center rounded-full transition lg:hidden ${
                open
                  ? "bg-white/10 text-white"
                  : solid
                    ? "bg-navy-900 text-white"
                    : "bg-white/15 text-white backdrop-blur"
              }`}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-[55] overflow-y-auto bg-navy-950 px-6 pb-10 pt-28 text-white lg:hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-20 size-80 rounded-full bg-gold-500/15 blur-3xl"
        />
        <ul className="relative space-y-1">
          {nav.map((item, i) => (
            <li key={item.href} style={{ animationDelay: `${i * 60}ms` }} className="animate-[fadeUp_.6s_both]">
              <Link
                href={item.href}
                onNavigate={() => setOpen(false)}
                className="font-display flex items-center justify-between border-b border-white/10 py-4 text-4xl font-medium hover:text-gold-300"
              >
                {item.label}
                <ArrowUpRight className="size-6 text-gold-400" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative mt-10 space-y-2 text-white/70">
          <a href={site.phoneHref} className="block text-lg">
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="block">
            {site.email}
          </a>
          <div className="flex flex-wrap gap-3 pt-4 text-sm">
            {site.portals.map((p) => (
              <a key={p.label} href={p.href} className="rounded-full border border-white/20 px-4 py-2">
                {p.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
