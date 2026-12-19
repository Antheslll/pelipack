"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { headerCta, logo, navigationLinks } from "@/data/site.data";
import { ButtonLink } from "./button-link.component";
import { Icon } from "./icon.component";
import { ImagePlaceholder } from "./image-placeholder.component";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  // Menu aktif = yang paling spesifik, jadi /products/finishing hanya menandai "Finishing".
  const activeHref = navigationLinks
    .map((link) => link.href)
    .filter((href) => href === pathname || (href !== "/" && pathname.startsWith(`${href}/`)))
    .sort((first, second) => second.length - first.length)[0];
  const isActiveLink = (href) => href === activeHref;

  const handleCloseMenu = () => setIsMenuOpen(false);

  return (
    <header className="relative z-30 border-b border-line bg-white">
      <div className="container-page flex h-[72px] items-center justify-between gap-4 xl:h-[84px]">
        <Link href="/" className="relative block h-9 w-[150px]">
          <ImagePlaceholder
            image={logo.header}
            sizes="150px"
            isPriority
            isLabelHidden
            fit="contain"
            placeholderClassName="rounded-md !p-0"
          />
          {!logo.header.src && (
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-copy"
            >
              Logo
            </span>
          )}
        </Link>

        <div className="hidden items-center gap-[26px] xl:flex">
          <nav aria-label="Navigasi utama">
            <ul className="flex gap-[34px]">
              {navigationLinks.map((link) => {
                const isActive = isActiveLink(link.href);

                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative text-[15px] font-bold transition-colors hover:text-brand ${isActive ? "text-brand" : "text-ink"}`}
                    >
                      {link.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-2.5 left-1/2 size-[5px] -translate-x-1/2 rounded-full bg-brand"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <ButtonLink href={headerCta.href} hasArrow className="w-[208px] whitespace-nowrap !px-5 !text-sm">
            {headerCta.label}
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
          className="flex size-11 items-center justify-center rounded-lg border border-border text-ink xl:hidden"
        >
          <Icon name={isMenuOpen ? "close" : "menu"} />
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navigasi utama"
          className="absolute inset-x-0 top-full border-b border-line bg-white shadow-float xl:hidden"
        >
          <div className="container-page flex flex-col py-3">
            {navigationLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={handleCloseMenu}
                className={`py-3 text-[15px] font-bold ${isActiveLink(link.href) ? "text-brand" : "text-ink"}`}
              >
                {link.label}
              </Link>
            ))}
            <ButtonLink href={headerCta.href} onClick={handleCloseMenu} hasArrow className="mt-2">
              {headerCta.label}
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
