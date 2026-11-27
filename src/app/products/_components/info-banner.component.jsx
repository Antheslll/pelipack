import { Icon } from "@/components/icon.component";

export function InfoBanner({ children, className = "" }) {
  return (
    <p
      className={`flex min-h-[52px] items-center gap-3 rounded-[10px] px-5 py-3 text-sm font-bold ${className}`}
    >
      <Icon name="info" className="size-[18px] text-brand" />
      {children}
    </p>
  );
}
