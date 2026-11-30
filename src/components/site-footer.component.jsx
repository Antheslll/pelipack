import Link from "next/link";

import { contact, footer, logo, navigationLinks } from "@/data/site.data";
import { ButtonLink } from "./button-link.component";
import { Icon } from "./icon.component";
import { ImagePlaceholder } from "./image-placeholder.component";

function FooterLinkColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-base font-bold leading-[22px] text-white">{title}</h2>
      <ul className="mt-[19px] text-[15px] leading-[34px]">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer id="kontak" className="bg-night pt-16 text-white/55 lg:pt-20">
      <div className="container-page">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.2fr_1.5fr_1.2fr] lg:gap-6 lg:pb-[76px] xl:grid-cols-[380px_150px_200px_280px_190px] xl:gap-0">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="relative h-10 w-[158px]">
              <ImagePlaceholder
                image={logo.footer}
                tone="dark"
                sizes="158px"
                isLabelHidden
                fit="contain"
                placeholderClassName="rounded-md !p-0"
              />
              {!logo.footer.src && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white/70"
                >
                  Logo
                </span>
              )}
            </div>
            <p className="mt-[22px] max-w-[330px] text-sm leading-6">{footer.description}</p>
            <ButtonLink href={footer.cta.href} hasArrow className="mt-7 min-h-[46px] w-[208px] whitespace-nowrap !px-5 !text-sm">
              {footer.cta.label}
            </ButtonLink>
          </div>

          <FooterLinkColumn title={footer.navigationTitle} links={navigationLinks} />
          <FooterLinkColumn title={footer.servicesTitle} links={footer.services} />

          <div>
            <h2 className="text-base font-bold leading-[22px] text-white">{footer.contactTitle}</h2>
            <address className="mt-4 space-y-[11px] text-sm not-italic leading-[23px]">
              <p className="flex gap-3 pb-3">
                <Icon name="map-pin" className="mt-0.5 size-[18px] text-brand-light" />
                <span>
                  {contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
              <a href={contact.phoneHref} className="flex items-center gap-3 font-bold text-white">
                <Icon name="phone" className="size-[18px] text-brand-light" />
                {contact.phoneLabel}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 break-all font-bold text-white"
              >
                <Icon name="mail" className="size-[18px] text-brand-light" />
                {contact.email}
              </a>
            </address>
          </div>

          <div>
            <h2 className="text-base font-bold leading-[22px] text-white">{footer.hoursTitle}</h2>
            <dl className="mt-4 max-w-[240px] text-sm leading-[25px]">
              {footer.hours.map((item) => (
                <div key={item.day} className="flex justify-between gap-4">
                  <dt>{item.day}</dt>
                  <dd className={`font-bold ${item.isClosed ? "text-white/40" : "text-white/85"}`}>
                    {item.time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pb-[25px] pr-20 pt-[23px] sm:pr-24 min-[1400px]:pr-0 text-sm sm:flex-row sm:justify-between lg:mt-0">
          <p>{footer.copyright}</p>
          <a href={footer.website.href} className="font-bold text-brand-light">
            {footer.website.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
