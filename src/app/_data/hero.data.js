import { contact } from "@/data/site.data";

export const hero = {
  image: { src: "/home/01_hero.avif", alt: "Gambar hero: koleksi kemasan" },
  badge: "Manufacturing & Production Partner",
  title: [
    { text: "Partner Produksi" },
    { text: "Kemasan untuk" },
    { text: "Kebutuhan", accent: "Bisnis Anda." },
  ],
  description:
    "Pelipack menyediakan solusi produksi kemasan custom dengan pilihan material, spesifikasi, proses cetak, dan finishing yang dapat disesuaikan dengan kebutuhan produk serta standar perusahaan Anda.",
  primaryCta: { label: "Jelajahi Produk Kami", href: "/portfolio" },
  secondaryCta: { label: "Konsultasikan Kebutuhan Anda", href: "/contact" },
  productsLabel: "Produk Utama",
  products: ["Soft Box", "Corrugated Box", "Hard Box"],
  categoryCard: { title: "3 Kategori Produk", caption: "Soft · Corrugated · Hard Box" },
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
 
  },
};
