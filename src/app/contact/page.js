import { ConsultationPanel } from "./_components/consultation-panel.component";
import { ContactHero } from "./_components/contact-hero.component";
import { ContactInfoSection } from "./_components/contact-info-section.component";
import { QuotationForm } from "./_components/quotation-form.component";

export const metadata = {
  title: "Hubungi Kami — Pelipack",
  description:
    "Hubungi tim Pelipack dan ajukan permintaan penawaran produksi kemasan untuk perusahaan Anda.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactInfoSection />
      <div id="form" className="scroll-mt-4 py-16 lg:py-[110px]">
        <div className="container-page grid items-start gap-[30px] lg:grid-cols-[minmax(0,720fr)_minmax(0,450fr)]">
          <div>
            <QuotationForm />
          </div>
          <ConsultationPanel />
        </div>
      </div>
    </main>
  );
}
