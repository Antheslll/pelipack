import { contact } from "@/data/site.data";

export const closingCta = {
  image: { src: "", alt: "Gambar latar: kemasan" },
  eyebrow: "Mari Berdiskusi",
  title: [
    { text: "Sedang Mencari Partner" },
    { text: "Produksi Kemasan untuk" },
    { accent: "Perusahaan Anda?" },
  ],
  description:
    "Sampaikan kebutuhan kemasan, spesifikasi produk, dan jumlah produksi yang Anda perlukan. Tim Pelipack siap berdiskusi untuk memahami kebutuhan proyek Anda serta membantu mengidentifikasi pilihan solusi produksi yang sesuai.",
  primaryCta: { label: "Ajukan Permintaan Penawaran", href: contact.whatsappHref },
  secondaryCta: { label: "Konsultasikan Kebutuhan Anda", href: contact.whatsappHref },
};
