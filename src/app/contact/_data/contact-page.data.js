import { contact, logo } from "@/data/site.data";

const fullAddress =
  "Jl. SMPN No.19, Belimbing, Kec. Kosambi, Kabupaten Tangerang, Banten 15214";

const openingMessage =
  "Halo Pelipack, saya ingin berkonsultasi mengenai kebutuhan produksi kemasan untuk perusahaan saya.";

// Tombol WhatsApp di halaman ini membuka chat dengan pesan pembuka terisi.
const whatsappWithMessage = `${contact.whatsappHref}?text=${encodeURIComponent(openingMessage)}`;

export const contactHero = {
  breadcrumb: "Hubungi Kami",
  eyebrow: "Hubungi Kami",
  title: [{ text: "Mari Diskusikan Kebutuhan" }, { text: "Produksi", accent: "Kemasan Anda." }],
  description:
    "Sampaikan kebutuhan kemasan, spesifikasi produk, dan rencana produksi perusahaan Anda kepada tim Pelipack. Kami siap membantu mendiskusikan solusi yang sesuai dengan kebutuhan Anda.",
  primaryCta: { label: "Isi Form Penawaran", href: "#form" },
  whatsappCta: { label: "Konsultasi via WhatsApp", href: whatsappWithMessage },
  image: { src: "", alt: "Gambar hero hubungi kami" },
};

export const contactInfoSection = {
  eyebrow: "Informasi Kontak",
  title: [{ text: "Terhubung dengan" }, { accent: "Tim Pelipack." }],
  paragraphs: [
    "Untuk informasi produk, konsultasi spesifikasi, maupun kebutuhan produksi kemasan, Anda dapat menghubungi Pelipack melalui informasi kontak berikut.",
  ],
};

export const contactCards = [
  {
    number: "01",
    icon: "map-pin",
    label: "Alamat Perusahaan",
    values: [{ text: contact.addressLines.join(" ") }],
    description:
      "Tersedia informasi lokasi perusahaan untuk kebutuhan korespondensi dan kunjungan sesuai kesepakatan.",
  },
  {
    number: "02",
    icon: "whatsapp",
    label: "WhatsApp",
    isLarge: true,
    values: [{ text: contact.phoneLabel, href: whatsappWithMessage }],
    description:
      "Hubungi tim Pelipack untuk konsultasi dan informasi mengenai kebutuhan kemasan Anda.",
  },
  {
    number: "03",
    icon: "mail",
    label: "Email",
    isLarge: true,
    values: [{ text: contact.email, href: `mailto:${contact.email}` }],
    description:
      "Untuk pertanyaan, permintaan informasi, maupun korespondensi bisnis, Anda dapat menghubungi kami melalui email.",
  },
  {
    number: "04",
    icon: "clock",
    label: "Jam Operasional",
    values: [{ text: "Senin–Jumat: 08.00–17.00" }, { text: "Sabtu–Minggu: Tutup" }],
    description: "Silakan hubungi tim Pelipack pada jam operasional yang berlaku.",
  },
];

export const locationMap = {
  // Isi dengan URL embed Google Maps untuk menampilkan peta asli.
  embedUrl: "",
  embedTitle: "Peta lokasi Pelipack",
  placeholderLabel: "Area embed Google Maps",
  logo: logo.header,
  addressLines: [
    "Jl. SMPN No.19, Belimbing, Kec. Kosambi,",
    "Kabupaten Tangerang, Banten 15214",
  ],
  link: {
    label: "Buka di Google Maps",
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
  },
};

export const quotationFormContent = {
  eyebrow: "Request Form",
  title: "Ajukan Permintaan Penawaran.",
  description:
    "Ceritakan kebutuhan produksi kemasan perusahaan Anda. Lengkapi informasi berikut agar tim Pelipack dapat memahami spesifikasi dan kebutuhan proyek Anda dengan lebih baik.",
  requiredNote: "Wajib diisi",
  groups: {
    contact: { number: "01", title: "Informasi Kontak" },
    product: { number: "02", title: "Informasi Produk" },
    production: { number: "03", title: "Informasi Produksi" },
    detail: { number: "04", title: "Detail Kebutuhan" },
  },
  fields: {
    fullName: { label: "Nama Lengkap", placeholder: "Masukkan nama lengkap" },
    companyName: { label: "Nama Perusahaan", placeholder: "Masukkan nama perusahaan" },
    email: { label: "Email", placeholder: "procurement@perusahaan.com" },
    whatsapp: { label: "Nomor WhatsApp", placeholder: "812-3456-7890", prefix: "+62" },
    packagingType: { label: "Jenis Kemasan" },
    productName: { label: "Nama Produk", placeholder: "Contoh: Serum 30 ml" },
    dimensions: {
      label: "Dimensi Kemasan (P × L × T)",
      unit: "cm",
      items: [
        { name: "length", placeholder: "P", label: "Panjang (cm)" },
        { name: "width", placeholder: "L", label: "Lebar (cm)" },
        { name: "height", placeholder: "T", label: "Tinggi (cm)" },
      ],
    },
    material: { label: "Pilihan Material", placeholder: "Pilih material" },
    finishing: { label: "Pilihan Finishing", placeholder: "Pilih finishing" },
    quantity: { label: "Estimasi Jumlah Pesanan", placeholder: "Contoh: 5.000", unit: "pcs" },
    targetDate: { label: "Target Waktu Produksi / Pengiriman", placeholder: "Pilih tanggal" },
    location: { label: "Lokasi Pengiriman", placeholder: "Kota / kabupaten tujuan pengiriman" },
    message: {
      label: "Pesan atau Keterangan Tambahan",
      placeholder:
        "Jelaskan kebutuhan, karakteristik produk, atau informasi lain yang perlu kami ketahui.",
    },
    artwork: { label: "Upload Desain / Artwork" },
    reference: { label: "Upload Referensi Kemasan" },
  },
  optionalLabel: "(Opsional)",
  dropzoneLabel: "Seret file atau klik untuk unggah",
  removeFileLabel: "Hapus file",
  consent:
    "Saya menyetujui penggunaan data yang saya kirimkan untuk keperluan tindak lanjut permintaan penawaran oleh tim Pelipack.",
  submitLabel: "Kirim Permintaan Penawaran",
  submittingLabel: "Mengirim…",
  invalidMessage: "Periksa kembali isian yang ditandai.",
  success: {
    title: "Terima kasih telah menghubungi Pelipack.",
    description:
      "Permintaan Anda telah diterima. Tim kami akan meninjau informasi yang disampaikan dan menghubungi Anda untuk pembahasan lebih lanjut.",
  },
};

export const packagingTypeOptions = [
  { value: "soft-box", label: "Soft Box" },
  { value: "corrugated-box", label: "Corrugated Box" },
  { value: "hard-box", label: "Hard Box" },
  { value: "undecided", label: "Belum Menentukan" },
];

export const materialOptions = [
  "Duplex",
  "Art Carton / Art Paper",
  "Ivory",
  "Corrugated",
  "Mika",
  "Kertas Samson",
  "Karton Kraft",
  "Sticker",
  "Belum Menentukan",
];

export const finishingOptions = [
  "Matte / Doff Lamination",
  "Glossy Lamination",
  "Emboss",
  "Hot Foil / Poly",
  "Spot UV",
  "Belum Menentukan",
];

export const consultationPanel = {
  logo: logo.footer,
  eyebrow: "Konsultasi Langsung",
  title: [{ text: "Butuh Konsultasi" }, { accent: "Langsung?" }],
  paragraphs: [
    "Masih ingin mendiskusikan kebutuhan kemasan sebelum mengajukan penawaran?",
    "Hubungi tim Pelipack melalui WhatsApp untuk berkonsultasi mengenai jenis kemasan, pilihan material, spesifikasi produk, dan kebutuhan produksi Anda.",
  ],
  messageLabel: "Pesan Pembuka Otomatis",
  openingMessage,
  cta: { label: "Konsultasi Gratis via WhatsApp", href: whatsappWithMessage },
  phoneLabel: contact.phoneLabel,
  phoneHref: contact.phoneHref,
  note: "Tim Pelipack siap membantu Anda mendiskusikan kebutuhan kemasan berdasarkan informasi awal yang disampaikan.",
  image: { src: "", alt: "Gambar contoh kemasan" },
};
