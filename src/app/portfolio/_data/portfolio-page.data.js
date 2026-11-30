import { contact } from "@/data/site.data";

export const portfolioHero = {
  breadcrumb: "Portofolio",
  eyebrow: "Portofolio",
  title: [
    { text: "Hasil Produksi" },
    { text: "Kemasan untuk" },
    { accent: "Berbagai Brand." },
  ],
  description:
    "Setiap brand memiliki kebutuhan kemasan dan spesifikasi yang berbeda. Kenali berbagai hasil pengerjaan Pelipack melalui dokumentasi proyek kemasan yang telah kami produksi.",
  primaryCta: { label: "Jelajahi Portfolio", href: "#brand" },
  secondaryCta: { label: "Konsultasikan kebutuhan Anda", href: contact.whatsappHref },
  mainImage: { src: "/portfolio/3.avif", alt: "Gambar hero portofolio" },
  mainBadge: "Soft Box · Corrugated · Hard Box",
  sampleBadge: "Contoh visual",
  sideImages: [
    { label: "Soft Box", image: { src: "/portfolio/5.avif", alt: "Gambar contoh Soft Box" } },
    { label: "Hard Box", image: { src: "/portfolio/4.avif", alt: "Gambar contoh Hard Box" } },
  ],
  documentationCard: { title: "Dokumentasi", caption: "hasil produksi per brand" },
};

export const brandSection = {
  eyebrow: "Brand Portfolio",
  title: [
    { text: "Berbagai Brand." },
    { accent: "Beragam Kebutuhan" },
    { accent: "Kemasan." },
  ],
  paragraphs: [
    "Setiap brand memiliki karakteristik produk dan kebutuhan pengemasan yang berbeda.",
    "Berikut merupakan sebagian brand yang pernah menjadi bagian dari proyek pengerjaan kemasan Pelipack.",
    "Melalui berbagai proyek tersebut, kami menghadirkan solusi produksi berdasarkan kebutuhan produk dan spesifikasi masing-masing brand.",
  ],
  filterLabel: "Filter jenis kemasan",
  hint: "ketuk kartu untuk melihat kemasan.",
  logoPlaceholder: "Logo Brand",
  smallLogoPlaceholder: "Logo",
  hoverLabel: "Lihat Hasil Produksi",
  loadMoreLabel: "Muat Lebih Banyak",
};

export const brandDetail = {
  eyebrow: "Detail Portfolio",
  closeLabel: "Tutup detail",
  sampleBadge: "Contoh visual",
  thumbnailLabel: "Tampilkan gambar",
  fields: [
    { key: "typeLabel", label: "Jenis Kemasan" },
    { key: "material", label: "Material" },
    { key: "finishing", label: "Finishing" },
  ],
  cta: { label: "Diskusikan Proyek Serupa", href: "/contact#form" },
};

export const packagingFilters = [
  { id: "all", label: "Semua Brand" },
  { id: "soft-box", label: "Soft Box" },
  { id: "corrugated-box", label: "Corrugated Box" },
  { id: "hard-box", label: "Hard Box" },
];

export const PAGE_SIZE = 12;
// Kartu yang detailnya terbuka saat halaman dimuat, sesuai desain.
export const DEFAULT_BRAND_ID = "brand-05";

// TODO: ganti dengan data brand asli (nama, logo, material, finishing, dan foto).
const UNPUBLISHED = "[Jika dapat dipublikasikan]";

const createPlaceholderBrand = (typeId, index) => {
  const number = String(index + 1).padStart(2, "0");

  return {
    id: `brand-${number}`,
    name: "[Nama Brand]",
    typeId,
    typeLabel: packagingFilters.find((filter) => filter.id === typeId).label,
    material: UNPUBLISHED,
    finishing: UNPUBLISHED,
    logo: { src: "", alt: `Logo brand ${number}` },
    images: [1, 2, 3].map((position) => ({
      src: "",
      alt: `Gambar hasil produksi ${position} brand ${number}`,
    })),
  };
};

export const brands = [
  "soft-box",
  "soft-box",
  "corrugated-box",
  "hard-box",
  "soft-box",
  "hard-box",
  "corrugated-box",
  "soft-box",
  "soft-box",
  "corrugated-box",
  "hard-box",
  "soft-box",
  "corrugated-box",
  "hard-box",
  "soft-box",
  "corrugated-box",
].map(createPlaceholderBrand);

export const portfolioCta = {
  image: { src: "/portfolio/6-1x1.avif", alt: "Gambar latar: koleksi kemasan" },
  // Warna tepi gambar (atas ke bawah, tiap 10%) agar latar menyatu dengan gambar.
  // Perbarui jika gambar diganti, atau hapus untuk memakai warna tema.
  backdrop: {
    left: ["#03213b", "#03213b", "#011e38", "#011e38", "#001d37", "#00172e", "#001021", "#001d37", "#001b36", "#01162e", "#00152b"],
    right: ["#124572", "#0e3e6a", "#063054", "#042748", "#01203f", "#02213f", "#032a4f", "#053258", "#063664", "#084178", "#07447d"],
  },
  title: [{ text: "Wujudkan Kebutuhan Kemasan" }, { text: "Anda", accent: "Bersama Kami." }],
  paragraphs: [
    "Setiap perusahaan memiliki kebutuhan kemasan dengan spesifikasi yang berbeda.",
    "Sampaikan kebutuhan produk dan rencana produksi Anda kepada tim Pelipack untuk mendiskusikan solusi kemasan yang sesuai.",
  ],
  actions: [
    { label: "Konsultasikan Kebutuhan Anda", href: contact.whatsappHref, hasArrow: true },
  ],
};
