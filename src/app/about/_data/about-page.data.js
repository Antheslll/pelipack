import { contact } from "@/data/site.data";

// CATATAN: desain memuat dua tahun berbeda (1999 pada judul dan kartu, 1998 pada
// paragraf dan timeline). Teks disalin apa adanya; konfirmasikan tahun yang benar.

export const aboutHero = {
  breadcrumb: "Tentang Kami",
  eyebrow: "Tentang Kami",
  title: [{ text: "Mengenal Pelipack" }, { accent: "Lebih Dekat." }],
  description:
    "Mitra produksi kemasan yang mendukung kebutuhan bisnis melalui solusi percetakan dan packaging custom.",
  tags: ["Printing", "Packaging Production", "Custom Packaging"],
  image: { src: "/about/15_about-hero.avif", alt: "Gambar hero tentang kami" },
  badge: "Mitra produksi dan manufaktur",
  foundedCard: {
    label: "Berdiri Sejak",
    year: "1999",
    caption: "Percetakan & produksi kemasan",
  },
};

export const whoWeAre = {
  eyebrow: "Siapa Kami",
  title: [
    { text: "Berpengalaman dalam" },
    { text: "Percetakan dan Produksi" },
    { text: "Kemasan", accent: "Sejak 1999." },
  ],
  paragraphs: [
    "Pelipack merupakan perusahaan yang bergerak di bidang percetakan dan produksi kemasan, berdiri sejak tahun 1998.",
    "Berawal dari bidang percetakan, Pelipack terus mengembangkan layanan untuk memenuhi kebutuhan kemasan berbagai jenis produk dan industri.",
    "Dengan fokus pada kebutuhan spesifikasi, pemilihan material, proses cetak, dan finishing, Pelipack hadir sebagai mitra produksi yang mendukung kebutuhan packaging perusahaan Anda.",
  ],
  image: { src: "/about/16_about-collection.avif", alt: "Gambar koleksi kemasan" },
  imageBadge: "Contoh visual · koleksi kemasan",
  detailImage: { src: "/about/seduh-tani.avif", alt: "Gambar finishing" },
  detailBadge: "Detail finishing",
  timeline: {
    start: { title: "1998", caption: "Berawal dari bidang percetakan" },
    end: { title: "Kini", caption: "Partner produksi kemasan" },
  },
};

export const aboutCta = {
  image: { src: "/about/packaging_square.avif", alt: "Gambar latar: susunan kemasan" },
  title: [{ text: "Mari Diskusikan" }, { text: "Kebutuhan Kemasan", accent: "Anda." }],
  paragraphs: [
    "Setiap kebutuhan produksi memiliki spesifikasi yang berbeda. Sampaikan kebutuhan kemasan perusahaan Anda kepada tim Pelipack untuk mendiskusikan solusi yang sesuai.",
  ],
  actions: [
    { label: "Konsultasikan Kebutuhan Anda", href: "/contact", hasArrow: true },
    { label: "Lihat Produk Kami", href: "/portfolio", variant: "outline-light" },
  ],
  contacts: [
    { icon: "phone", label: contact.phoneLabel, href: contact.phoneHref },
    { icon: "mail", label: contact.email, href: `mailto:${contact.email}` },
  ],
};
