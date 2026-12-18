import { contact } from "@/data/site.data";

// Gambar dengan src "" tampil sebagai placeholder: isi path-nya saat gambar tersedia.

const consultLink = { label: "Konsultasikan Kebutuhan Anda", href: "/contact" };
const applicationCaption = "Contoh aplikasi pada folding carton";

export const sampleBadge = "Contoh Visual";
export const traitsLabel = "Karakteristik Visual";

export const finishingHero = {
  parent: { label: "Produk", href: "/products" },
  breadcrumb: "Finishing",
  eyebrow: "Finishing",
  title: [
    { text: "Detail Finishing yang" },
    { text: "Membentuk", accent: "Karakter" },
    { accent: "Akhir Kemasan." },
  ],
  description:
    "Setiap pilihan finishing memiliki karakteristik tampilan dan hasil akhir yang berbeda. Pelipack menyediakan berbagai pilihan finishing yang dapat dipertimbangkan untuk melengkapi kebutuhan spesifikasi dan tampilan kemasan Anda.",
  primaryCta: { label: "Jelajahi Pilihan Finishing", href: "#pilihan-finishing" },
  secondaryCta: consultLink,
  listTitle: "Pilihan Finishing",
  image: { src: "/finishing/finishing-hero-branded.avif", alt: "gambar finishing packaging" },
};

export const finishingIntro = {
  eyebrow: "Pilihan Finishing",
  title: [
    { text: "Setiap Finishing" },
    { text: "Memberikan" },
    { accent: "Karakteristik Hasil Akhir" },
    { accent: "yang Berbeda." },
  ],
  paragraphs: [
    "Finishing merupakan salah satu bagian dalam proses pengerjaan kemasan yang menentukan karakteristik tampilan permukaannya.",
    "Mulai dari efek matte dan glossy, detail permukaan timbul, hingga aksen foil dan lapisan mengilap pada area tertentu, setiap finishing memberikan hasil visual yang berbeda.",
    "Memahami karakteristik tersebut membantu perusahaan menentukan pilihan finishing yang sesuai dengan kebutuhan desain dan spesifikasi kemasan.",
  ],
};

export const finishingCollection = {
  eyebrow: "Finishing Collection",
  title: [
    { text: "Lima Pilihan Finishing" },
    { text: "untuk", accent: "Kebutuhan" },
    { accent: "Kemasan Anda." },
  ],
  paragraphs: [
    "Kenali berbagai pilihan finishing yang dapat digunakan untuk memberikan karakteristik tampilan berbeda pada permukaan kemasan.",
  ],
  linkLabel: "Pelajari Detail",
};

export const finishingTypes = [
  {
    id: "matte-lamination",
    number: "01",
    name: "Matte Lamination",
    shortName: "Matte",
    summary: "Permukaan dengan karakteristik matte atau doff.",
    characteristic: "Permukaan dengan efek matte atau doff",
    image: { src: "/finishing/vector.avif", alt: "matte-lamination-image" },
  },
  {
    id: "glossy-lamination",
    number: "02",
    name: "Glossy Lamination",
    shortName: "Glossy",
    summary: "Permukaan dengan karakteristik mengilap.",
    characteristic: "Permukaan mengilap dan memantulkan cahaya",
    image: { src: "/finishing/vector (1).avif", alt: "glossy-lamination-image" },
  },
  {
    id: "emboss",
    number: "03",
    name: "Emboss",
    shortName: "Emboss",
    summary: "Efek timbul pada elemen tertentu di permukaan kemasan.",
    characteristic: "Memberikan efek timbul pada permukaan",
    image: { src: "/finishing/vector (2).avif", alt: "emboss-image" },
  },
  {
    id: "hot-foil",
    number: "04",
    name: "Hot Foil / Poly",
    shortName: "Hot Foil / Poly",
    summary: "Aksen lapisan foil pada bagian tertentu sesuai desain.",
    characteristic: "Memberikan aksen lapisan foil",
    image: { src: "/finishing/vector (3).avif", alt: "hot-foil-image" },
  },
  {
    id: "spot-uv",
    number: "05",
    name: "Spot UV",
    shortName: "Spot UV",
    summary: "Efek mengilap pada area tertentu yang dipilih.",
    characteristic: "Efek mengilap pada area tertentu",
    image: { src: "/finishing/vector (4).avif", alt: "spot-uv-image" },
  },
];

export const matteDetail = {
  id: "matte-lamination",
  eyebrow: "Finishing 01",
  title: [
    { text: "Matte Lamination. Tampilan" },
    { text: "Permukaan dengan" },
    { accent: "Karakteristik Doff." },
  ],
  paragraphs: [
    "Matte Lamination memberikan tampilan permukaan dengan efek matte atau doff.",
    "Finishing ini menghasilkan permukaan yang tidak mengilap sehingga memberikan karakter visual yang berbeda dibandingkan permukaan glossy.",
  ],
  traits: [
    "Permukaan matte.",
    "Pantulan cahaya minimal.",
    "Tampilan permukaan tidak mengilap.",
  ],
  link: consultLink,
  visual: {
    label: "Permukaan matte / doff",
    image: { src: "/finishing/vector (5).avif", alt: "Gambar permukaan Matte Lamination" },
    insetImage: { src: "/finishing/vector (6).avif", alt: applicationCaption },
    insetCaption: applicationCaption,
  },
};

export const glossyDetail = {
  id: "glossy-lamination",
  eyebrow: "Finishing 02",
  title: [
    { text: "Glossy Lamination." },
    { text: "Permukaan Mengilap" },
    { text: "dengan", accent: "Pantulan Cahaya." },
  ],
  paragraphs: [
    "Glossy Lamination menghasilkan permukaan dengan karakteristik mengilap dan memantulkan cahaya.",
    "Finishing ini memberikan tampilan visual yang berbeda melalui permukaan dengan efek glossy.",
  ],
  traits: [
    "Permukaan mengilap.",
    "Memantulkan cahaya.",
    "Efek glossy pada permukaan kemasan.",
  ],
  link: consultLink,
  visual: {
    label: "Pantulan cahaya pada permukaan glossy",
    image: { src: "/finishing/vector (7).avif", alt: "Gambar permukaan Glossy Lamination" },
    insetImage: { src: "/finishing/vector (8).avif", alt: applicationCaption },
    insetCaption: applicationCaption,
  },
};

export const embossDetail = {
  id: "emboss",
  eyebrow: "Finishing 03",
  title: [
    { text: "Emboss. Memberikan" },
    { text: "Dimensi pada", accent: "Permukaan" },
    { accent: "Kemasan." },
  ],
  paragraphs: [
    "Emboss merupakan teknik finishing yang memberikan efek timbul pada elemen tertentu di permukaan kemasan.",
    "Pengerjaan ini menghasilkan perbedaan dimensi pada bagian yang dipilih sehingga detail tersebut dapat terlihat melalui perubahan bentuk permukaan.",
  ],
  traits: [
    { icon: "layers", text: "Efek timbul pada permukaan." },
    { icon: "box", text: "Perbedaan dimensi pada elemen tertentu." },
    { icon: "sun", text: "Detail permukaan yang dapat terlihat melalui pencahayaan dan sudut pandang." },
  ],
  link: consultLink,
  visual: {
    label: "Efek timbul terlihat melalui pencahayaan samping",
    image: { src: "/finishing/vector (9).avif", alt: "Gambar permukaan Emboss" },
    insetImage: { src: "/finishing/vector (10).avif", alt: applicationCaption },
    insetCaption: applicationCaption,
  },
};

export const hotFoilDetail = {
  id: "hot-foil",
  eyebrow: "Finishing 04",
  title: [{ text: "Hot Foil / Poly. Aksen Foil" }, { text: "pada", accent: "Detail Kemasan." }],
  paragraphs: [
    "Hot Foil / Poly memberikan aksen lapisan foil pada bagian tertentu di permukaan kemasan sesuai desain.",
    "Finishing ini dapat digunakan untuk menampilkan detail visual dengan karakteristik foil yang berbeda dari permukaan material di sekitarnya.",
  ],
  traits: [
    "Aksen lapisan foil.",
    "Tampilan visual yang memiliki efek reflektif.",
    "Penerapan pada area tertentu sesuai desain.",
  ],
  link: consultLink,
  visual: {
    label: "Warna foil pada visual hanya contoh",
    image: { src: "/finishing/vector (11).avif", alt: "Gambar permukaan Hot Foil / Poly" },
    insetImage: { src: "/finishing/vector (12).avif", alt: applicationCaption },
    insetCaption: applicationCaption,
  },
};

export const spotUvDetail = {
  id: "spot-uv",
  eyebrow: "Finishing 05",
  title: [{ text: "Spot UV. Efek Mengilap pada" }, { accent: "Area Tertentu." }],
  paragraphs: [
    "Spot UV merupakan finishing yang menghasilkan efek permukaan mengilap pada area tertentu yang dipilih.",
    "Penerapannya memungkinkan sebagian elemen desain memiliki karakteristik permukaan glossy, sementara area lainnya tetap mempertahankan tampilan permukaan yang berbeda.",
  ],
  traits: [
    "Efek mengilap pada area tertentu.",
    "Aplikasi selektif pada elemen desain.",
    "Perbedaan karakteristik permukaan dalam satu kemasan.",
  ],
  link: consultLink,
  visual: {
    label: "Area glossy vs area non-glossy",
    image: { src: "/finishing/vector (13).avif", alt: "Gambar permukaan Spot UV" },
    insetImage: { src: "/finishing/vector (14).avif", alt: applicationCaption },
    insetCaption: applicationCaption,
  },
};

export const finishingComparison = {
  eyebrow: "Finishing Comparison",
  title: [
    { text: "Kenali Perbedaan" },
    { accent: "Karakteristik Setiap" },
    { accent: "Finishing." },
  ],
  paragraphs: [
    "Setiap finishing memiliki karakteristik permukaan yang berbeda.",
    "Melalui perbandingan berikut, Anda dapat memahami perbedaan visual dari masing-masing pilihan finishing sebelum menentukan spesifikasi kemasan.",
  ],
  columns: { number: "No", name: "Jenis Finishing", characteristic: "Karakteristik Utama" },
};

// TODO: jawaban ini tidak terlihat pada desain; ganti dengan jawaban resmi.
const PENDING_ANSWER = "Jawaban akan dilengkapi.";

export const finishingFaq = {
  eyebrow: "Frequently Asked Questions",
  title: [{ text: "Pertanyaan" }, { text: "Seputar", accent: "Pilihan" }, { accent: "Finishing." }],
  description:
    "Informasi berikut membantu Anda memahami perbedaan setiap finishing sebelum menentukan spesifikasi kemasan.",
  contactCard: {
    title: "Masih memiliki pertanyaan?",
    description: "Diskusikan langsung dengan tim kami.",
    phoneLabel: contact.phoneLabel,
    phoneHref: contact.phoneHref,
  },
  defaultOpen: ["01", "04"],
  questions: [
    {
      number: "01",
      question: "Apa perbedaan Matte Lamination dan Glossy Lamination?",
      answer:
        "Matte Lamination menghasilkan permukaan dengan efek matte atau doff yang tidak mengilap. Sementara Glossy Lamination menghasilkan permukaan mengilap dengan pantulan cahaya.",
    },
    // Jawaban 02 dan 03 diambil dari deskripsi finishing di halaman yang sama.
    {
      number: "02",
      question: "Apa yang dimaksud dengan Emboss pada kemasan?",
      answer: embossDetail.paragraphs[0],
    },
    {
      number: "03",
      question: "Apa fungsi Hot Foil / Poly pada kemasan?",
      answer: hotFoilDetail.paragraphs[0],
    },
    {
      number: "04",
      question: "Apa perbedaan Hot Foil / Poly dan Spot UV?",
      answer:
        "Hot Foil / Poly memberikan aksen lapisan foil pada permukaan kemasan, sedangkan Spot UV menghasilkan efek mengilap pada area tertentu yang dipilih.",
    },
    {
      number: "05",
      question: "Apakah beberapa jenis finishing dapat digunakan dalam satu kemasan?",
      answer: "Ya, beberapa jenis finishing dapat dikombinasikan dalam satu kemasan untuk menghasilkan tampilan yang lebih menarik dan eksklusif. Misalnya, kombinasi Matte Lamination dengan Spot UV, Emboss dengan Hot Foil, atau teknik finishing lainnya sesuai kebutuhan desain dan karakter kemasan.",
    },
    {
      number: "06",
      question: "Bagaimana menentukan finishing yang sesuai untuk kebutuhan kemasan?",
      answer: "Pemilihan finishing dapat disesuaikan dengan konsep desain, karakter produk, target pasar, serta kesan yang ingin ditampilkan. Finishing matte cocok untuk tampilan elegan, glossy untuk kesan mengilap, sedangkan Spot UV, Emboss, dan Hot Foil dapat digunakan untuk menonjolkan elemen desain tertentu. Pemilihan juga perlu mempertimbangkan kesesuaian material dan kebutuhan produksi.",
    },
  ],
};

export const finishingCta = {
  image: { src: "/finishing/finishing-cta-branded.avif", alt: "gambar packaging CTA" },
  eyebrow: "Let's Discuss Your Requirements",
  title: [
    { text: "Tentukan Finishing yang" },
    { text: "Sesuai dengan Spesifikasi" },
    { accent: "Kemasan Anda." },
  ],
  paragraphs: [
    "Setiap pilihan finishing memiliki karakteristik hasil akhir yang berbeda.",
    "Diskusikan kebutuhan finishing kemasan Anda bersama tim Pelipack untuk memahami pilihan pengerjaan yang dapat dipertimbangkan berdasarkan desain, material, dan spesifikasi produksi.",
  ],
  actions: [{ ...consultLink, variant: "primary", hasArrow: true }],
};
