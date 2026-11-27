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
  "ivory",
  "corrugated-board",
  "kraft-paper",
  "samson-paper",
  "mika",
  "sticker",
];

const DEFAULT_GRAMMAGE = "Sesuai spesifikasi proyek";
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
    image: { src: "", alt: "Gambar Duplex" },
  },
  {
    id: "art-carton",
    name: "Art Carton",
    description: "Permukaan halus ber-coating untuk hasil cetak yang tajam.",
    application: "Kemasan retail & kosmetik",
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "", alt: "Gambar Art Carton" },
  },
  {
    id: "corrugated-board",
    name: "Corrugated Board",
    description: "Struktur bergelombang (flute) untuk kekuatan dan perlindungan.",
    application: "Pengiriman & distribusi",
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "", alt: "Gambar Corrugated Board" },
  },
  {
    id: "kraft-paper",
    name: "Kraft Paper",
    description: "Serat alami berwarna cokelat dengan tampilan natural.",
    application: "Kemasan natural & lifestyle",
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "", alt: "Gambar Kraft Paper" },
  },
  {
    id: "ivory",
    name: "Ivory",
    description: PENDING_DESCRIPTION,
    application: PENDING_APPLICATION,
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "", alt: "Gambar Ivory" },
  },
  {
    id: "samson-paper",
    name: "Samson Paper",
    description: PENDING_DESCRIPTION,
    application: PENDING_APPLICATION,
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "", alt: "Gambar Samson Paper" },
  },
  {
    id: "mika",
    name: "Mika",
    description: PENDING_DESCRIPTION,
    application: PENDING_APPLICATION,
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "", alt: "Gambar Mika" },
  },
  {
    id: "sticker",
    name: "Sticker",
    description: PENDING_DESCRIPTION,
    application: PENDING_APPLICATION,
    grammage: DEFAULT_GRAMMAGE,
    image: { src: "", alt: "Gambar Sticker" },
  },
];
