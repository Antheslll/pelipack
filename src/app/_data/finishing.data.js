export const finishingSection = {
  eyebrow: "Printing & Finishing",
  title: [
    { text: "Proses Cetak dan Finishing" },
    { text: "untuk Memenuhi Spesifikasi" },
    { accent: "Kemasan Anda." },
  ],
  paragraphs: [
    "Kualitas akhir kemasan ditentukan oleh berbagai aspek, mulai dari proses pencetakan hingga tahap finishing. Setiap pilihan finishing memiliki karakteristik tampilan dan hasil akhir yang berbeda.",
    "Pelipack menyediakan beberapa alternatif finishing yang dapat dikonsultasikan dan disesuaikan dengan kebutuhan spesifikasi serta karakteristik kemasan.",
  ],
  detailLink: { label: "Lihat detail hasil", href: "#" },
};

export const defaultFinishingId = "hot-foil";

// TODO: teks berikut tidak tersedia pada desain; ganti dengan konten resmi.
const PENDING_DESCRIPTION = "Deskripsi finishing akan dilengkapi.";

export const finishings = [
  {
    id: "matte-lamination",
    number: "01",
    name: "Matte Lamination",
    description: PENDING_DESCRIPTION,
    image: { src: "", alt: "Gambar Matte Lamination" },
  },
  {
    id: "glossy-lamination",
    number: "02",
    name: "Glossy Lamination",
    description: PENDING_DESCRIPTION,
    image: { src: "", alt: "Gambar Glossy Lamination" },
  },
  {
    id: "emboss",
    number: "03",
    name: "Emboss",
    description: PENDING_DESCRIPTION,
    image: { src: "", alt: "Gambar Emboss" },
  },
  {
    id: "hot-foil",
    number: "04",
    name: "Hot Foil / Poly",
    description: "Memberikan aksen lapisan foil pada bagian tertentu sesuai desain.",
    image: { src: "", alt: "Gambar Hot Foil / Poly" },
  },
  {
    id: "spot-uv",
    number: "05",
    name: "Spot UV",
    description: PENDING_DESCRIPTION,
    image: { src: "", alt: "Gambar Spot UV" },
  },
];
