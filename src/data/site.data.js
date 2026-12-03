/** Alamat publik website; dipakai footer, sitemap, dan robots. */
export const siteUrl = "https://pelipack.id";

// Data global: kontak, navigasi, header, dan footer.
// Link "#" = halaman tujuannya belum ada.

export const contact = {
  phoneLabel: "+62 851-7998-1681",
  phoneHref: "tel:+6285179981681",
  // Nomor WhatsApp diasumsikan sama dengan nomor telepon pada desain.
  whatsappHref: "https://wa.me/6285179981681",
  email: "pelipack1@gmail.com",
  addressLines: [
    "Jl. SMPN No.19, Belimbing,",
    "Kec. Kosambi, Kab. Tangerang,",
    "Banten 15214",
  ],
};

export const floatingWhatsapp = {
  label: "Konsultasi via WhatsApp",
  href: contact.whatsappHref,
};

export const logo = {
  header: { src: "/logo-pelipack-hd.png", alt: "Logo Pelipack" },
  footer: { src: "/logo-pelipack-w-hd.png", alt: "Logo Pelipack (versi putih)" },
};

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Tentang Kami", href: "/about" },
  { label: "Produk", href: "/products" },
  // Belum ada halaman tersendiri: mengarah ke section di home.
  { label: "Industri", href: "/#industri" },
  { label: "Kapabilitas", href: "/#kapabilitas" },
  { label: "Portofolio", href: "/portfolio" },
];

export const headerCta = { label: "Ajukan Penawaran", href: "/contact#form" };

export const footer = {
  description:
    "Pelipack merupakan partner produksi kemasan yang menyediakan solusi cetak dan pengemasan berdasarkan kebutuhan produk serta spesifikasi bisnis pelanggan.",
  cta: { label: "Ajukan Penawaran", href: "/contact#form" },
  navigationTitle: "Navigasi",
  servicesTitle: "Produk & Layanan",
  services: [
    { label: "Soft Box", href: "/products#soft-box" },
    { label: "Corrugated Box", href: "/products#corrugated-box" },
    { label: "Hard Box", href: "/products#hard-box" },
    { label: "Konsultasi Kebutuhan", href: "/contact" },
    { label: "Desain & Artwork", href: "/#keunggulan" },
    { label: "Printing & Finishing", href: "/products#finishing" },
  ],
  contactTitle: "Kontak",
  hoursTitle: "Jam Operasional",
  hours: [
    { day: "Senin", time: "08.00 – 17.00" },
    { day: "Selasa", time: "08.00 – 17.00" },
    { day: "Rabu", time: "08.00 – 17.00" },
    { day: "Kamis", time: "08.00 – 17.00" },
    { day: "Jumat", time: "08.00 – 17.00" },
    { day: "Sabtu", time: "Tutup", isClosed: true },
    { day: "Minggu", time: "Tutup", isClosed: true },
  ],
  copyright: "© 2026 Pelipack. Seluruh hak dilindungi.",
  website: { label: "pelipack.id", href: siteUrl },
};
