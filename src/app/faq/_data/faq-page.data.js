import { contact } from "@/data/site.data";

export const faqHero = {
  breadcrumb: "FAQ",
  eyebrow: "FAQ",
  title: [{ text: "Temukan Jawaban Seputar" }, { text: "Kebutuhan", accent: "Kemasan Anda." }],
  description:
    "Kami memahami bahwa setiap kebutuhan produksi memiliki pertimbangan tersendiri. Temukan informasi mengenai produk, material, spesifikasi, dan proses pemesanan kemasan Pelipack melalui pertanyaan yang sering diajukan.",
  jumpLabel: "Langsung ke",
  image: { src: "/faq/31_faq-hero.avif", alt: "Gambar hero FAQ" },
  countLabel: "Pertanyaan",
  categoryCountPrefix: "dalam",
  categoryCountSuffix: "kategori",
};

export const faqSidebar = {
  eyebrow: "Informasi Sebelum Produksi",
  title: [{ text: "Pertanyaan yang" }, { accent: "Sering Diajukan." }],
  description:
    "Berikut beberapa informasi yang dapat membantu Anda memahami produk dan layanan Pelipack sebelum memulai kebutuhan produksi kemasan.",
  contactCard: {
    titleLines: ["Tidak menemukan", "jawaban yang Anda cari?"],
    description: "Hubungi tim kami secara langsung.",
    phoneLabel: contact.phoneLabel,
    phoneHref: contact.phoneHref,
  },
};

export const faqCategoryLabels = { prefix: "Kategori", countSuffix: "pertanyaan" };

export const faqNote =
  "Informasi minimum order, estimasi waktu produksi, dan pengiriman dikonfirmasi kembali sesuai spesifikasi setiap proyek.";

// TODO: jawaban berikut tidak tersedia pada desain; ganti dengan jawaban resmi.
const PENDING_ANSWER = [
  {
    type: "text",
    value:
      "Jawaban untuk pertanyaan ini akan dilengkapi. Silakan hubungi tim kami untuk informasi lebih lanjut.",
  },
];

const text = (value) => ({ type: "text", value });
const checklist = (items) => ({ type: "checklist", items });

// Pertanyaan yang terbuka saat halaman dimuat, sesuai desain.
export const defaultOpenQuestions = ["01", "05", "09"];

export const faqCategories = [
  {
    id: "produk-spesifikasi",
    number: "01",
    name: "Produk & Spesifikasi",
    shortName: "Produk & Spesifikasi",
    questions: [
      {
        number: "01",
        question: "Jenis kemasan apa saja yang diproduksi Pelipack?",
        answer: [
          text(
            "Pelipack menyediakan tiga kategori utama produk kemasan, yaitu Soft Box, Corrugated Box, dan Hard Box.",
          ),
          text(
            "Setiap kategori memiliki karakteristik konstruksi dan kebutuhan material yang berbeda. Silakan konsultasikan jenis kemasan yang sesuai dengan kebutuhan produk Anda.",
          ),
        ],
      },
      {
        number: "02",
        question: "Apakah Pelipack menerima permintaan ukuran dan spesifikasi custom?",
        answer: PENDING_ANSWER,
      },
      {
        number: "03",
        question: "Material apa saja yang tersedia untuk kebutuhan kemasan?",
        answer: [
  {
    type: "text",
    value:
      "Pelipack menyediakan berbagai jenis kertas, seperti Duplex, HVS, art paper, art karton, ivory, samson, kraft paper dan mika.",
  },
],
      },
    ],
  },
  {
    id: "desain-kualitas",
    number: "02",
    name: "Desain & Kualitas Produksi",
    shortName: "Desain & Kualitas",
    questions: [
      { number: "04", question: "Apakah Pelipack menerima desain dari pelanggan?", answer: [
  {
    type: "text",
    value:
      "Kami menerima file desain Anda dan juga menyediakan jasa desain profesional jika diperlukan.",
  },
]},
      {
        number: "05",
        question: "Apakah pelanggan dapat melihat contoh cetakan sebelum produksi massal?",
        answer: [
          text(
            "Ya. Pelipack menyediakan proof cetak atau dummy sebagai acuan pemeriksaan sebelum produksi massal.",
          ),
          text(
            "Hal ini membantu pelanggan meninjau desain dan hasil yang direncanakan sebelum proses produksi dilanjutkan.",
          ),
        ],
      },
      {
        number: "06",
        question: "Bagaimana Pelipack memastikan kesesuaian warna hasil cetak?",
        answer: [
  {
    type: "text",
    value:
      "Kami menggunakan standar warna CMYK dan proof cetak untuk memastikan akurasi warna.",
  },
],
      },
    ],
  },
  {
    id: "pemesanan-produksi",
    number: "03",
    name: "Pemesanan & Produksi",
    shortName: "Pemesanan & Produksi",
    questions: [
      {
        number: "07",
        question: "Berapa minimum order untuk setiap jenis kemasan?",
        answer: [
  {
    type: "text",
    value:
      "Minimum pemesanan untuk setiap jenis kemasan adalah 1.000 pcs.",
  },
],
      },
      { number: "08", question: "Berapa lama estimasi waktu produksi kemasan?", answer: [
  {
    type: "text",
    value:
      "Waktu produksi tergantung pada kompleksitas dan jumlah pesanan, biasanya berkisar antara 10-20 hari kerja.",
  },
] },
      {
        number: "09",
        question: "Bagaimana cara menentukan harga produksi kemasan?",
        answer: [
          text("Harga produksi ditentukan berdasarkan beberapa faktor, antara lain:"),
          checklist([
            "Jenis kemasan",
            "Ukuran dan dimensi",
            "Jumlah pesanan",
            "Jenis material",
            "Pilihan finishing",
            "Spesifikasi pengerjaan",
          ]),
          text(
            "Untuk mendapatkan penawaran yang sesuai, silakan sampaikan kebutuhan dan spesifikasi produk kepada tim Pelipack.",
          ),
        ],
      },
      {
        number: "10",
        question: "Apakah Pelipack menyediakan layanan pengiriman?",
        answer: [
  {
    type: "text",
    value:
      "Ya, kami dapat mengatur pengiriman langsung untuk daerah Jabodetabek dan ke seluruh Indonesia melalui expedisi kepercayaan kami.",
  },
],
      },
    ],
  },
];

export const faqCta = {
  image: { src: "/faq/32_faq-cta.avif", alt: "Gambar latar: tumpukan kemasan" },
  title: [
    { text: "Butuh Informasi Lebih Lanjut" },
    { text: "Mengenai Kebutuhan" },
    { accent: "Produksi Anda?" },
  ],
  paragraphs: [
    "Setiap proyek memiliki spesifikasi dan kebutuhan yang berbeda.",
    "Apabila Anda membutuhkan informasi lebih lanjut mengenai produk, material, atau proses produksi kemasan, tim Pelipack siap membantu mendiskusikan kebutuhan Anda.",
  ],
  actions: [
    { label: "Ajukan Permintaan Penawaran", href: "/contact#form", variant: "white", hasArrow: true },
  ],
};
