export function Eyebrow({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <p
      className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] ${
        tone === "light" ? "text-gold-400" : "text-gold-600"
      }`}
    >
      <span className="h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}
