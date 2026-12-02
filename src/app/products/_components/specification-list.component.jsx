/**
 * Tabel spesifikasi label–nilai. items: [{ label, value }]
 * isTabletCompact: kolom label lebih sempit di tablet, untuk tabel yang hanya setengah lebar.
 */
export function SpecificationList({ items, tone = "light", isTabletCompact = false }) {
  const isDark = tone === "dark";

  return (
    <dl className={`border-t ${isDark ? "border-white/10" : "border-line"}`}>
      {items.map((item) => (
        <div
          key={item.label}
          className={`grid min-h-12 grid-cols-[110px_1fr] items-center gap-x-2 border-b py-2 sm:grid-cols-[150px_1fr] sm:gap-x-0 lg:grid-cols-[130px_1fr] xl:grid-cols-[150px_1fr] ${isTabletCompact ? "md:max-lg:grid-cols-[104px_1fr]" : ""} ${isDark ? "border-white/10" : "border-line"}`}
        >
          <dt
            className={`text-[11px] font-bold uppercase ${isDark ? "text-white/50" : "text-muted"}`}
          >
            {item.label}
          </dt>
          <dd className={`text-sm font-bold sm:text-[15px] ${isDark ? "text-white" : "text-ink"}`}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
