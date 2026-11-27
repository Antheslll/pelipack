import { contact } from "@/data/site.data";

export const productHero = {
  breadcrumb: "Produk",
  eyebrow: "Produk Kami",
  title: [
    { text: "Pilihan Kemasan yang" },
    { text: "Disesuaikan dengan" },
    { accent: "Kebutuhan Produksi" },
    { accent: "Anda." },
  ],
  description:
    "Pelipack menyediakan berbagai pilihan produk kemasan custom dengan pertimbangan material, dimensi, konstruksi, dan finishing sesuai kebutuhan serta karakteristik produk perusahaan Anda.",
  primaryCta: { label: "Jelajahi Produk", href: "#kategori" },
  secondaryCta: { label: "Konsultasikan Spesifikasi", href: contact.whatsappHref },
  image: { src: "", alt: "Gambar hero produk" },
  categoryCard: {
    title: "Kategori Produk",
    items: [
      { number: "01", name: "Soft Box", href: "#soft-box" },
      { number: "02", name: "Corrugated Box", href: "#corrugated-box" },
      { number: "03", name: "Hard Box", href: "#hard-box" },
    ],
  },
  jumpLabel: "Lihat Detail",
  jumpLinks: [
    { label: "Soft Box", href: "#soft-box", isHighlighted: true },
    { label: "Corrugated Box", href: "#corrugated-box" },
    { label: "Hard Box", href: "#hard-box" },
    { label: "Material", href: "#material" },
    { label: "Printing & Finishing", href: "#finishing" },
    { label: "Panduan Spesifikasi", href: "#panduan" },
  ],
};

export const categorySection = {
  eyebrow: "Kategori Produk",
  title: [
    { text: "Temukan Jenis Kemasan yang" },
    { text: "Sesuai dengan", accent: "Kebutuhan" },
    { accent: "Produk Anda." },
  ],
  paragraphs: [
    "Setiap produk memiliki kebutuhan pengemasan yang berbeda.",
    "Pelipack menyediakan beberapa kategori produk kemasan yang dapat dipertimbangkan berdasarkan karakteristik produk, kebutuhan penggunaan, serta spesifikasi yang diperlukan.",
    "Kenali pilihan produk kami untuk menemukan alternatif kemasan yang sesuai dengan kebutuhan perusahaan Anda.",
  ],
};

export const categories = [
  {
    number: "01",
    name: "Soft Box",
    description:
      "Pilihan kemasan custom dengan penyesuaian bentuk, dimensi, material, dan finishing berdasarkan kebutuhan produk.",
    link: { label: "Pelajari Soft Box", href: "#soft-box" },
    image: { src: "", alt: "Gambar kategori Soft Box" },
  },
  {
    number: "02",
    name: "Corrugated Box",
    description:
      "Kemasan berbahan corrugated board dengan spesifikasi konstruksi dan dimensi yang dapat disesuaikan berdasarkan kebutuhan pengemasan produk.",
    link: { label: "Pelajari Corrugated Box", href: "#corrugated-box" },
    image: { src: "", alt: "Gambar kategori Corrugated Box" },
  },
  {
    number: "03",
    name: "Hard Box",
    description:
      "Kemasan rigid dengan konstruksi kokoh dan tampilan premium, dengan pilihan ukuran, material, dan finishing sesuai kebutuhan produk.",
    link: { label: "Pelajari Hard Box", href: "#hard-box" },
    image: { src: "", alt: "Gambar kategori Hard Box" },
  },
];

export const sampleBadge = "Contoh visual";

export const softBox = {
  eyebrow: "01 — Soft Box",
  title: [
    { text: "Soft Box yang Disesuaikan" },
    { accent: "dengan Karakteristik" },
    { accent: "Produk Anda." },
  ],
  paragraphs: [
    "Setiap kebutuhan kemasan memiliki pertimbangan tersendiri, mulai dari bentuk dan dimensi hingga pemilihan material serta detail finishing.",
    "Pelipack menyediakan pilihan Soft Box yang dapat dikonsultasikan berdasarkan karakteristik produk dan spesifikasi kemasan yang dibutuhkan.",
    "Melalui pembahasan spesifikasi sejak awal, kebutuhan kemasan dapat dipersiapkan sesuai dengan tujuan penggunaan dan hasil akhir yang diharapkan.",
  ],
  specifications: [
    { label: "Bentuk & Variasi", value: "Disesuaikan dengan bentuk produk" },
    { label: "Material", value: "Duplex, Ivory, Art Carton" },
    { label: "Dimensi", value: "Custom — P × L × T sesuai produk" },
    { label: "Printing", value: "Offset Printing" },
    { label: "Finishing", value: "Doff, Glossy, Emboss" },
  ],
  cta: { label: "Konsultasikan Soft Box", href: contact.whatsappHref },
  gallery: [
    {
      caption: "Variasi bentuk & ukuran",
      image: { src: "", alt: "Gambar variasi bentuk Soft Box" },
    },
    { caption: "Detail lipatan & struktur", image: { src: "", alt: "Gambar detail lipatan" } },
    { caption: "Permukaan cetak", image: { src: "", alt: "Gambar permukaan cetak" } },
  ],
};

export const corrugatedBox = {
  eyebrow: "02 — Corrugated Box",
  title: [
    { text: "Corrugated Box dengan" },
    { accent: "Spesifikasi Sesuai Kebutuhan" },
    { accent: "Produk." },
  ],
  paragraphs: [
    "Corrugated Box merupakan salah satu pilihan kemasan berbahan corrugated board yang dapat disesuaikan berdasarkan kebutuhan dimensi, konstruksi, dan penggunaan produk.",
    "Pemilihan spesifikasi perlu mempertimbangkan karakteristik produk serta kebutuhan penanganan dan distribusi.",
    "Pelipack membantu mendiskusikan kebutuhan kemasan Corrugated Box agar spesifikasi yang dipilih sesuai dengan tujuan penggunaannya.",
  ],
  gallery: [
    {
      caption: "Tertutup, terbuka & variasi ukuran",
      image: { src: "", alt: "Gambar variasi Corrugated Box" },
    },
    {
      caption: "Struktur corrugated & hasil cetak",
      image: { src: "", alt: "Gambar struktur corrugated" },
    },
    { caption: "Blank & kemasan jadi", image: { src: "", alt: "Gambar blank dan kemasan jadi" } },
  ],
  specifications: [
    { icon: "box", label: "Konstruksi", value: "Sesuai fungsi pengemasan" },
    { icon: "layers", label: "Material", value: "Corrugated board" },
    { icon: "ruler", label: "Dimensi", value: "Custom P × L × T" },
    { icon: "printer", label: "Printing", value: "Sesuai kebutuhan desain" },
    { icon: "truck", label: "Penggunaan", value: "Penanganan & distribusi" },
  ],
  link: { label: "Konsultasikan Corrugated Box", href: contact.whatsappHref },
};

export const hardBox = {
  eyebrow: "03 — Hard Box",
  title: [
    { text: "Hard Box dengan" },
    { text: "Konstruksi yang" },
    { text: "Disesuaikan dengan" },
    { accent: "Kebutuhan Produk Anda." },
  ],
  paragraphs: [
    "Hard Box merupakan pilihan kemasan dengan konstruksi rigid yang dirancang untuk memberikan struktur kemasan yang kokoh serta tampilan produk yang lebih eksklusif.",
    "Pelipack menyediakan solusi Hard Box dengan pilihan bentuk, dimensi, material, dan finishing yang dapat disesuaikan berdasarkan karakteristik serta kebutuhan pengemasan produk.",
  ],
  constructionLabel: "Contoh Konstruksi",
  constructions: ["Two-piece (Lid & Base)", "Magnetic Closure", "Drawer"],
  specifications: [
    { label: "Material", value: "Board dengan kertas pelapis pilihan" },
    { label: "Dimensi", value: "Custom sesuai produk" },
    { label: "Finishing", value: "Doff, Glossy, Emboss" },
    { label: "Aplikasi", value: "Kemasan premium & gift set" },
  ],
  cta: { label: "Konsultasikan Hard Box", href: contact.whatsappHref },
  gallery: [
    { caption: "Struktur rigid box", image: { src: "", alt: "Gambar struktur rigid box" } },
    { caption: "Detail sudut & konstruksi", image: { src: "", alt: "Gambar detail sudut" } },
    { caption: "Interior kemasan", image: { src: "", alt: "Gambar interior kemasan" } },
  ],
};

export const materialSection = {
  eyebrow: "Pilihan Material",
  title: [{ text: "Kenali Material yang Mendukung" }, { accent: "Spesifikasi Kemasan Anda." }],
  paragraphs: [
    "Pemilihan material merupakan bagian penting dalam menentukan karakteristik dan fungsi kemasan. Setiap material memiliki karakteristik, ketebalan, gramatur, serta kesesuaian penggunaan yang berbeda.",
    "Pelipack menyediakan beberapa pilihan material yang dapat dipertimbangkan berdasarkan jenis kemasan, karakteristik produk, dan kebutuhan spesifikasi perusahaan Anda.",
  ],
  notice:
    "Informasi gramatur, ketebalan, dan kesesuaian material untuk setiap produk dikonfirmasi oleh tim produksi Pelipack saat konsultasi.",
  applicationLabel: "Aplikasi",
};

export const productMaterials = [
  {
    number: "01",
    name: "Duplex",
    description:
      "Pilihan material kertas untuk kebutuhan kemasan dengan karakteristik dan spesifikasi yang dapat disesuaikan.",
    application: "Soft Box",
    image: { src: "", alt: "Gambar material Duplex" },
  },
  {
    number: "02",
    name: "Art Carton / Art Paper",
    description:
      "Material berbasis kertas yang dapat digunakan sesuai kebutuhan aplikasi dan karakteristik hasil cetak.",
    application: "Soft Box & label",
    image: { src: "", alt: "Gambar material Art Carton" },
  },
  {
    number: "03",
    name: "Ivory",
    description:
      "Pilihan material kertas untuk kebutuhan kemasan dengan pertimbangan ketebalan dan spesifikasi produk.",
    application: "Soft Box",
    image: { src: "", alt: "Gambar material Ivory" },
  },
  {
    number: "04",
    name: "Corrugated",
    description:
      "Material bergelombang yang digunakan untuk kebutuhan konstruksi Corrugated Box.",
    application: "Corrugated Box",
    image: { src: "", alt: "Gambar material Corrugated" },
  },
  {
    number: "05",
    name: "Mika",
    description:
      "Pilihan material mika untuk aplikasi kemasan tertentu sesuai kebutuhan produk.",
    application: "Aplikasi tertentu",
    image: { src: "", alt: "Gambar material Mika" },
  },
  {
    number: "06",
    name: "Kertas Samson",
    description:
      "Material kertas dengan karakteristik warna dan tekstur khas untuk kebutuhan kemasan tertentu.",
    application: "Kemasan tertentu",
    image: { src: "", alt: "Gambar Kertas Samson" },
  },
  {
    number: "07",
    name: "Karton Kraft",
    description:
      "Pilihan material karton kraft untuk kebutuhan kemasan dengan karakteristik material tertentu.",
    application: "Kemasan tertentu",
    image: { src: "", alt: "Gambar Karton Kraft" },
  },
  {
    number: "08",
    name: "Sticker",
    description: "Material untuk kebutuhan label dan aplikasi perekat pada kemasan.",
    application: "Label & perekat",
    image: { src: "", alt: "Gambar material Sticker" },
  },
];

export const printingSection = {
  eyebrow: "Printing & Finishing",
  title: [
    { text: "Pilihan Proses Cetak dan Finishing" },
    { text: "untuk Hasil Kemasan yang" },
    { accent: "Sesuai Spesifikasi." },
  ],
  paragraphs: [
    "Selain pemilihan material, proses cetak dan finishing menjadi bagian penting dalam menentukan hasil akhir kemasan.",
    "Pelipack menyediakan pilihan proses dan detail finishing yang dapat dikonsultasikan berdasarkan kebutuhan produk, karakteristik material, serta spesifikasi yang diinginkan.",
  ],
  offset: {
    badge: "Printing",
    title: "Offset Printing",
    description:
      "Proses cetak offset untuk kebutuhan produksi kemasan sesuai spesifikasi dan persiapan artwork.",
    image: { src: "", alt: "Gambar offset printing" },
  },
  finishingLabel: "Pilihan Finishing",
  notice:
    "Pilihan finishing lainnya dapat ditambahkan setelah dikonfirmasi berdasarkan layanan yang tersedia.",
};

export const productFinishings = [
  {
    id: "matte",
    number: "01",
    tabLabel: "Matte / Doff Lamination",
    name: "Matte / Doff",
    description: "Memberikan tampilan permukaan dengan efek matte.",
    image: { src: "", alt: "Gambar finishing matte" },
  },
  {
    id: "glossy",
    number: "02",
    tabLabel: "Glossy Lamination",
    name: "Glossy Lamination",
    description: "Menghasilkan permukaan dengan karakteristik mengilap.",
    image: { src: "", alt: "Gambar finishing glossy" },
  },
  {
    id: "emboss",
    number: "03",
    tabLabel: "Emboss",
    name: "Emboss",
    description: "Memberikan efek timbul pada bagian tertentu di permukaan kemasan.",
    image: { src: "", alt: "Gambar finishing emboss" },
  },
];

export const specificationGuide = {
  eyebrow: "Panduan Spesifikasi",
  title: [
    { text: "Persiapkan Kebutuhan Kemasan" },
    { text: "Anda", accent: "Sebelum Memulai Produksi." },
  ],
  description:
    "Informasi spesifikasi yang jelas membantu proses konsultasi dan persiapan produksi berjalan lebih terarah. Sebelum mengajukan kebutuhan kemasan, terdapat beberapa informasi yang dapat Anda persiapkan untuk membantu tim Pelipack memahami kebutuhan proyek.",
  image: { src: "", alt: "Gambar pengukuran kemasan" },
  checklist: {
    title: "Checklist Spesifikasi",
    items: [
      { label: "Jenis kemasan", isDone: true },
      { label: "Dimensi produk", isDone: true },
      { label: "Jumlah kebutuhan", isDone: false },
    ],
  },
  items: [
    {
      number: "01",
      icon: "box",
      title: "Jenis Kemasan",
      description:
        "Tentukan jenis kemasan yang dibutuhkan, seperti Soft Box, Corrugated Box, atau Hard Box.",
    },
    {
      number: "02",
      icon: "ruler",
      title: "Dimensi Produk",
      description:
        "Informasikan ukuran panjang, lebar, dan tinggi sesuai kebutuhan kemasan.",
    },
    {
      number: "03",
      icon: "grid",
      title: "Jumlah Kebutuhan",
      description: "Sampaikan estimasi jumlah pesanan yang dibutuhkan untuk proyek Anda.",
    },
    {
      number: "04",
      icon: "layers",
      title: "Material",
      description: "Sampaikan pilihan material yang diinginkan apabila sudah ditentukan.",
    },
    {
      number: "05",
      icon: "pencil",
      title: "Desain / Artwork",
      description: "Lampirkan file desain, artwork, atau referensi visual apabila tersedia.",
    },
    {
      number: "06",
      icon: "sparkles",
      title: "Finishing",
      description: "Informasikan preferensi finishing yang diinginkan sesuai kebutuhan produk.",
    },
  ],
  cta: { label: "Ajukan Permintaan Penawaran", href: "/contact#form" },
};

export const productCta = {
  image: { src: "", alt: "Gambar latar: kemasan di podium" },
  title: [{ text: "Sudah Menentukan" }, { text: "Kebutuhan Kemasan Anda?" }],
  paragraphs: [
    "Sampaikan jenis kemasan, spesifikasi, material, serta jumlah produksi yang Anda perlukan.",
    "Tim Pelipack siap berdiskusi untuk memahami kebutuhan proyek dan membantu Anda menentukan langkah selanjutnya.",
  ],
  actions: [
    { label: "Ajukan Permintaan Penawaran", href: "/contact#form", variant: "white", hasArrow: true },
    { label: "Konsultasikan Produk Anda", href: contact.whatsappHref, variant: "outline-light" },
  ],
  contacts: [
    { icon: "phone", label: `WhatsApp ${contact.phoneLabel}`, href: contact.whatsappHref },
  ],
};
