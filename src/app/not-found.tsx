import Image from "next/image";
import Link from "next/link";
import { photo } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden bg-navy-950 text-white">
      <Image src={photo("joy")} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
      <div className="mx-auto max-w-7xl px-6 pt-24">
        <p className="font-display text-[clamp(6rem,20vw,14rem)] leading-none text-gold-300">404</p>
        <h1 className="font-display mt-4 text-4xl md:text-6xl">This page went out to play.</h1>
        <p className="mt-4 max-w-lg text-lg text-white/70">The page you’re looking for doesn’t exist or has moved.</p>
        <Link href="/" className="mt-10 inline-flex rounded-full bg-gold-500 px-7 py-4 font-bold text-navy-950 hover:bg-gold-400">
          Back to home
        </Link>
      </div>
    </section>
  );
}
