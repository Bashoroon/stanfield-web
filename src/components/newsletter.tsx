"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export function Newsletter() {
  const id = useId();
  const [done, setDone] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Newsletter subscription")}&body=${encodeURIComponent(`Please add ${email} to the Stanfield newsletter.`)}`;
    setDone(true);
  }
  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
      <div className="flex rounded-full bg-white p-1.5 ring-1 ring-navy-900/10 focus-within:ring-2 focus-within:ring-gold-500">
        <input id={`${id}-email`} name="email" type="email" required placeholder="Your email address" autoComplete="email" className="min-w-0 flex-1 bg-transparent px-5 text-ink placeholder:text-ink/40 focus:outline-none" />
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-navy-700">
          Subscribe <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-3 text-sm text-ink/55" role="status">{done ? "Thanks! Your mail app should open to confirm." : "School news, events and updates, now and then."}</p>
    </form>
  );
}
