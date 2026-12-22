"use client";

import { useId, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";

/**
 * There is no mail backend yet, so the form drafts an email in the visitor's
 * own mail app, addressed to the school.
 */
export function ContactForm() {
  const id = useId();
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `${f.get("topic")} enquiry from ${f.get("name")}`;
    const body = [
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Email: ${f.get("email")}`,
      `Enquiry: ${f.get("topic")}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "mt-2 w-full rounded-2xl border-0 bg-cream px-5 py-4 text-ink ring-1 ring-navy-900/10 transition placeholder:text-ink/35 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500";
  const label = "text-sm font-semibold text-navy-900";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor={`${id}-name`} className={label}>Full name</label>
        <input id={`${id}-name`} name="name" required autoComplete="name" className={field} placeholder="Your name" />
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className={label}>Phone</label>
        <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" className={field} placeholder="080..." />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className={label}>Email</label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
      </div>
      <div>
        <label htmlFor={`${id}-topic`} className={label}>I’m enquiring about</label>
        <select id={`${id}-topic`} name="topic" className={field} defaultValue="Admission">
          <option>Admission</option>
          <option>Nursery</option>
          <option>Primary</option>
          <option>Secondary</option>
          <option>General</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-message`} className={label}>Message</label>
        <textarea id={`${id}-message`} name="message" rows={5} required className={field} placeholder="Tell us about your child and how we can help." />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="group inline-flex items-center gap-3 rounded-full bg-navy-900 px-8 py-4 font-bold text-white transition hover:bg-navy-700">
          Send enquiry <Send className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </button>
        <p className="text-sm text-ink/60" role="status">
          {sent ? `Your mail app should open with the message ready. If it didn’t, email ${site.email}.` : "Opens your email app with your message ready to send."}
        </p>
      </div>
    </form>
  );
}
