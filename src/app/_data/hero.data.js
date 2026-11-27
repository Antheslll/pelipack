import { contact } from "@/data/site.data";

export const hero = {
  image: { src: "/hero-section/hero-banner.avif", alt: "Gambar hero: koleksi kemasan" },
  badge: "Manufacturing & Production Partner",
  title: [
    { text: "Partner Produksi" },
    { text: "Kemasan untuk" },
    { text: "Kebutuhan", accent: "Bisnis Anda." },
  ],
  description:
    "Pelipack menyediakan solusi produksi kemasan custom dengan pilihan material, spesifikasi, proses cetak, dan finishing yang dapat disesuaikan dengan kebutuhan produk serta standar perusahaan Anda.",
  primaryCta: { label: "Jelajahi Produk Kami", href: "#produk" },
  secondaryCta: { label: "Konsultasikan Kebutuhan Anda", href: contact.whatsappHref },
  productsLabel: "Produk Utama",
  products: ["Soft Box", "Corrugated Box", "Hard Box"],
  categoryCard: { title: "3 Kategori Produk", caption: "Soft · Corrugated · Hard Box" },
  whatsapp: { label: "Konsultasi via WhatsApp", href: contact.whatsappHref },
  specificationCard: {
    number: "01",
    title: "Spesifikasi",
    subtitle: "Kemasan Custom",
    description: "Dimensi, konstruksi & jumlah disesuaikan kebutuhan",
  },
  materialCard: {
    number: "02",
    title: "Pilihan Material",
    description: "Dikonsultasikan sesuai karakteristik produk",
    options: ["Duplex", "Art Carton", "Ivory", "Kraft", "+4"],
  },
  processCard: {
    number: "03",
    title: "Proses Produksi",
    steps: ["Konsultasi", "Produksi", "Pengiriman"],
    description: "Terstruktur dari konsultasi hingga pengiriman",
    image: { src: "/hero-section/package-small-card.avif", alt: "Gambar proses" },
  },
};
