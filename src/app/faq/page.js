import { ClosingCta } from "@/components/closing-cta.component";
import { Icon } from "@/components/icon.component";

import { FaqCategoryList } from "./_components/faq-category-list.component";
import { FaqHero } from "./_components/faq-hero.component";
import { FaqSidebar } from "./_components/faq-sidebar.component";
import { faqCta, faqNote } from "./_data/faq-page.data";
import ContactCard from "./_components/contact-card.component";

export const metadata = {
  title: "FAQ — Pelipack",
  description: "Jawaban seputar produk, material, spesifikasi, dan pemesanan kemasan Pelipack.",
};

export default function FaqPage() {
  return (
    <main>
      <FaqHero />
      <div className="py-16 lg:pb-[104px] lg:pt-[98px]">
        <div className="container-page grid items-start gap-12 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-x-[50px] xl:grid-cols-[310px_minmax(0,1fr)] xl:gap-x-[70px]">
          <FaqSidebar />
          <div className="lg:pt-5">
            <FaqCategoryList />
            <p className="mt-10 flex items-start gap-2.5 text-[13px] leading-5 text-muted xl:-ml-[26px]">
              <Icon name="info" className="mt-px size-4" />
              {faqNote}
            </p>
          </div>
        </div>
        <div className="w-full px-5">
        <ContactCard portrait={true}/>

        </div>
        
      </div>
      <ClosingCta content={faqCta} isImageWide className="lg:min-h-[640px]" />
    </main>
  );
}
