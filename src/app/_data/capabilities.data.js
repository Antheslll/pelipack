export const capabilitiesSection = {
  eyebrow: "Kapabilitas Produksi",
  title: [
    { text: "Kapabilitas Produksi di Balik" },
    { text: "Setiap", accent: "Kebutuhan Kemasan." },
  ],
  paragraphs: [
    "Produksi kemasan membutuhkan koordinasi berbagai tahapan kerja, mulai dari persiapan material, proses pencetakan, pembentukan struktur, hingga pemeriksaan hasil akhir.",
    "Pelipack mengembangkan proses produksi dengan memperhatikan kebutuhan spesifikasi dan karakteristik setiap proyek.",
  ],
  overlay: {
    text: "Kenali fasilitas, peralatan, dan tahapan pengerjaan Pelipack.",
    link: { label: "Lihat Kapabilitas", href: "#" },
  },
  note: "Visual pada halaman ini merupakan ilustrasi konseptual. Dokumentasi fasilitas aktual Pelipack akan diperbarui.",
};

// Item pertama tampil sebagai kartu besar.
export const capabilities = [
  { icon: "scissors", label: "Die Cutting", image: { src: "/home/Clip_path_group_8.avif", alt: "Gambar Die Cutting" } },
  { icon: "box", label: "Folding & Gluing", image: { src: "/home/Clip_path_group_9.avif", alt: "Gambar Folding & Gluing" } },
  {
    icon: "shield-check",
    label: "Quality Control",
    image: { src: "/home/Clip_path_group_10.avif", alt: "Gambar Quality Control" },
  },
];

export const capabilityStats = [
  { icon: "box", value: "3", title: "Kategori Produk", caption: "Soft, Corrugated, Hard Box" },
  { icon: "layers", value: "8", title: "Pilihan Material", caption: "Duplex hingga Sticker" },
  {
    icon: "sparkles",
    value: "5",
    title: "Pilihan Finishing",
    caption: "Laminasi, Emboss, Foil, UV",
  },
  { icon: "refresh", value: "6", title: "Tahap Produksi", caption: "Konsultasi s.d. pengiriman" },
];
