import Link from "next/link";

import { Icon } from "./icon.component";

const VARIANT_CLASSES = {
  primary: "bg-brand text-white border-brand hover:bg-brand-strong hover:border-brand-strong",
  outline: "bg-white text-ink border-border hover:border-brand hover:text-brand",
  "outline-light": "text-white border-white/80 hover:bg-white/10",
  white: "bg-white text-ink border-white hover:bg-brand-tint",
  ghost: "text-ink border-border hover:border-brand hover:text-brand",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  hasArrow = false,
  icon,
  className = "",
  ...props
}) {
  // Route internal memakai Link; anchor dan URL eksternal memakai <a>.
  const Component = href.startsWith("/") ? Link : "a";

  return (
    <Component
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-4 rounded-lg border px-[25px] py-2 text-center text-[15px] font-bold transition-colors ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {icon}
      {children}
      {hasArrow && <Icon name="arrow-right" className="size-[18px]" />}
    </Component>
  );
}
