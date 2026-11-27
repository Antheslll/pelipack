export function Eyebrow({ children, tone = "light" }) {
  const toneClass = tone === "dark" ? "text-brand-light" : "text-brand";

  return (
    <p className={`flex items-center gap-3 text-xs font-bold uppercase leading-4 ${toneClass}`}>
      <span aria-hidden="true" className="h-0.5 w-7 bg-current" />
      {children}
    </p>
  );
}
