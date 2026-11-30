export const materialsSection = {
  eyebrow: "Pilihan Material",
  title: [
    { text: "Material yang Tepat Dimulai" },
    { text: "dari", accent: "Spesifikasi yang Jelas." },
  ],
  paragraphs: [
    "Pemilihan material merupakan salah satu faktor penting dalam menentukan karakteristik dan fungsi kemasan. Setiap material memiliki ketebalan, gramatur, struktur, dan karakteristik yang berbeda.",
    "Pelipack menyediakan beberapa pilihan material yang dapat dikonsultasikan berdasarkan jenis produk, kebutuhan kemasan, dan spesifikasi produksi.",
  ],
  applicationLabel: "Aplikasi",
  grammageLabel: "Gramatur",
};

// Urutan tombol filter mengikuti desain (berbeda dari urutan kartu).
export const materialFilterOrder = [
  "duplex",
  "art-carton",
  "corrugated-board",
  "kraft-paper",
  "ivory",
  "samson-paper",
  "sticker",
];

const DEFAULT_GRAMMAGE = "Sesuai Kebutuhan Produk";
// TODO: teks berikut tidak tersedia pada desain; ganti dengan konten resmi.
const PENDING_DESCRIPTION = "Deskripsi material akan dilengkapi.";
const PENDING_APPLICATION = "Akan dilengkapi";

export const materials = [
  {
    id: "duplex",
    name: "Duplex",
    description: "Sisi depan putih ber-coating dengan sisi belakang abu-abu.",
    application: "Soft box F&B, consumer goods",
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "/home/Generated Image (1).avif", alt: "Gambar Duplex" },
  },
  {
    id: "art-carton",
    name: "Art Carton",
    description: "Permukaan halus ber-coating untuk hasil cetak yang tajam.",
    application: "Kemasan retail & kosmetik",
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "/home/Generated Image (2).avif", alt: "Gambar Art Carton" },
  },
  {
    id: "corrugated-board",
    name: "Corrugated Board",
    description: "Struktur bergelombang (flute) untuk kekuatan dan perlindungan.",
    application: "Pengiriman & distribusi",
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "/home/Generated Image (3).avif", alt: "Gambar Corrugated Board" },
  },
  {
    id: "kraft-paper",
    name: "Kraft Paper",
    description: "Serat alami berwarna cokelat dengan tampilan natural.",
    application: "Kemasan natural & lifestyle",
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "/home/Generated Image (4).avif", alt: "Gambar Kraft Paper" },
  },
  {
    id: "ivory",
    name: "Ivory",
    description: "Kedua sisi berwarna putih dengan permukaan halus dan ber-coating, cocok untuk kebutuhan cetak kemasan dengan tampilan premium.",
    application: "Kemasan kosmetik, personal care, dan retail premium",
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "/home/Clip path group (5).avif", alt: "Gambar Ivory" },
  },
  {
    id: "samson-paper",
    name: "Samson Paper",
    description: "Kertas berwarna cokelat dengan karakter serat natural dan tampilan sederhana yang memberikan kesan ramah lingkungan.",
    application: "Kemasan F&B, produk natural, dan lifestyle.",
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "/home/Clip path group (8).avif", alt: "Gambar Samson Paper" },
  },
  {
    id: "sticker",
    name: "Sticker",
    description: "Material berperekat dengan berbagai pilihan permukaan dan karakteristik yang dapat disesuaikan dengan kebutuhan aplikasi.",
    application: "Label produk, identitas kemasan, dan informasi produk.",
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "/home/Clip path group (7).avif", alt: "Gambar Sticker" },
  },
];
