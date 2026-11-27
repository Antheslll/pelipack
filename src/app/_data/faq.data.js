import { contact } from "@/data/site.data";

export const faqSection = {
  eyebrow: "FAQ",
  title: [
    { text: "Informasi yang Perlu" },
    { text: "Anda Ketahui Sebelum" },
    { accent: "Memulai Proyek." },
  ],
  paragraphs: [
    "Memahami spesifikasi, proses pemesanan, dan persyaratan produksi merupakan langkah penting sebelum menentukan partner produksi kemasan.",
    "Temukan jawaban atas beberapa pertanyaan yang sering diajukan mengenai produk, material, minimum pemesanan, dan proses produksi Pelipack.",
  ],
  cta: { label: "Lihat Semua FAQ", href: "/faq" },
  contactCard: {
    title: "Masih memiliki pertanyaan?",
    description: "Diskusikan langsung dengan tim kami.",
    phoneLabel: contact.phoneLabel,
    phoneHref: contact.phoneHref,
  },
};

// TODO: jawaban berikut tidak tersedia pada desain; ganti dengan jawaban resmi.
const PENDING_ANSWER =
  "Jawaban untuk pertanyaan ini akan dilengkapi. Silakan hubungi tim kami untuk informasi lebih lanjut.";

export const faqs = [
  {
    number: "01",
    question: "Jenis kemasan apa saja yang dapat diproduksi Pelipack?",
    answer:
      "Pelipack memproduksi Soft Box, Corrugated Box, dan Hard Box. Konstruksi, ukuran, material, dan finishing dapat dikonsultasikan sesuai karakteristik produk dan spesifikasi yang Anda butuhkan.",
  },
  { number: "02", question: "Material apa saja yang tersedia?", answer: PENDING_ANSWER },
  {
    number: "03",
    question: "Apakah Pelipack menerima spesifikasi ukuran custom?",
    answer: PENDING_ANSWER,
  },
  {
    number: "04",
    question: "Berapa minimum order untuk setiap jenis kemasan?",
    answer: PENDING_ANSWER,
  },
  { number: "05", question: "Berapa lama estimasi waktu produksi?", answer: PENDING_ANSWER },
  {
    number: "06",
    question: "Apakah Pelipack menerima desain dari pelanggan?",
    answer: PENDING_ANSWER,
  },
];
