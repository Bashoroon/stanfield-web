import { Plus } from "lucide-react";

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
      {items.map((item) => (
        <details key={item.q} className="group py-2">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-4 text-left">
            <span className="font-display text-xl leading-snug text-navy-900 md:text-2xl">{item.q}</span>
            <span className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-navy-900/15 text-navy-900 transition duration-300 group-open:rotate-45 group-open:border-gold-500 group-open:bg-gold-500">
              <Plus className="size-4" aria-hidden="true" />
            </span>
          </summary>
          <p className="max-w-3xl pb-5 pr-14 text-lg leading-relaxed text-ink/70">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
