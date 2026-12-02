import { Manrope } from "next/font/google";

import { PageEffects } from "@/components/page-effects.component";
import { SiteFooter } from "@/components/site-footer.component";
import { SiteHeader } from "@/components/site-header.component";
import { WhatsappFloatingButton } from "@/components/whatsapp-floating-button.component";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pelipack — Partner Produksi Kemasan",
  description:
    "Pelipack menyediakan solusi produksi kemasan custom dengan pilihan material, spesifikasi, proses cetak, dan finishing sesuai kebutuhan bisnis Anda.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={manrope.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <PageEffects>
          <SiteHeader />
          {children}
          <SiteFooter />
          <WhatsappFloatingButton />
        </PageEffects>
      </body>
    </html>
  );
}
