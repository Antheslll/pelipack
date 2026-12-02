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
  detailLink: { label: "Lihat detail hasil", href: "#to-finishing-appear" },
};

export const defaultFinishingId = "hot-foil";

// TODO: teks berikut tidak tersedia pada desain; ganti dengan konten resmi.
const PENDING_DESCRIPTION = "Deskripsi finishing akan dilengkapi.";

export const finishings = [
  {
    id: "matte-lamination",
    number: "01",
    name: "Matte Lamination",
    description: "Memberikan lapisan pelindung dengan tampilan permukaan doff yang halus, sehingga menghasilkan kesan elegan dan tidak mengilap.",
    image: { src: "/home/Clip_path_group_3.avif", alt: "Gambar Matte Lamination" },
    
  },
  {
    id: "glossy-lamination",
    number: "02",
    name: "Glossy Lamination",
    description: "Memberikan lapisan pelindung dengan permukaan mengilap yang membuat warna cetakan terlihat lebih cerah dan menghasilkan tampilan yang lebih menonjol.",
    image: { src: "/home/Clip_path_group_4.avif", alt: "Gambar Glossy Lamination" },
  },
  {
    id: "emboss",
    number: "03",
    name: "Emboss",
    description: "Memberikan efek timbul pada bagian tertentu permukaan kemasan untuk menciptakan tekstur dan dimensi visual pada elemen desain.",
    image: { src: "/home/Clip_path_group_5.avif", alt: "Gambar Emboss" },
  },
  {
    id: "hot-foil",
    number: "04",
    name: "Hot Foil / Poly",
    description: "Memberikan aksen lapisan foil pada bagian tertentu sesuai desain.",
    image: { src: "/home/Clip_path_group_2.avif", alt: "Gambar Hot Foil / Poly" },
  },
  {
    id: "spot-uv",
    number: "05",
    name: "Spot UV",
    description: "Memberikan lapisan mengilap pada area tertentu permukaan kemasan untuk menciptakan kontras visual antara bagian yang dilapisi dan tidak dilapisi.",
    image: { src: "/home/Clip_path_group_6.avif", alt: "Gambar Spot UV" },
  },
];
