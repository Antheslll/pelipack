# Existing Resources

Periksa di sini lalu verifikasi ke source code sebelum membuat function, utility, schema, atau struktur baru. Jangan anggap resource ada karena kategorinya tercantum. Belum ada → tulis "belum teridentifikasi", jangan karang contoh.

## 1. Aturan

- Cari di folder sesuai struktur aktual, function yang dipakai beberapa feature, schema validasi, dan script generator. Periksa implementasi dan cara pakai, bukan nama.
- Pakai yang ada jika sesuai. Tidak memadai → kembangkan atau buat baru sesuai konvensi, jangan duplikasi.
- Mengubah resource bersama: periksa semua pemakai, jaga kompatibilitas, uji yang terdampak, perbarui dokumen.
- Business logic feature tidak masuk utility umum. Utility satu feature tetap lokal. Tanpa utility terlalu abstrak.
- **Validasi:** frontend hanya untuk feedback; validasi wajib ada di backend. Pakai schema yang ada; pisahkan format dari business validation; error ikut format proyek.
- **Generator:** sebelum menjalankan, cek command, overwrite atau delete, dan dependency; periksa hasilnya. Tidak jelas atau berisiko → jangan jalankan tanpa otorisasi.

## 2. Daftar Resource Proyek

Per entri: nama, lokasi, tujuan, parameter, return, cara pakai, batasan.

Component global ada di `src/components/`; data kontak, navigasi, dan footer di `src/data/site.data.js`.

- **`ImagePlaceholder`** (`image-placeholder.component.jsx`): slot gambar. Props `image {src, alt}`, `tone` (`light`/`dark`), `sizes`, `isPriority`, `isLabelHidden`, `fit` (`cover`/`contain`), `placeholderClassName` dan `labelClassName` (hanya berlaku saat placeholder). `src` kosong → placeholder; terisi → `next/image` mode `fill`. Parent wajib `relative`/`absolute` dan berukuran.
- **`ButtonLink`** (`button-link.component.jsx`): link bergaya tombol. Props `href`, `variant` (`primary`/`outline`/`outline-light`/`ghost`/`white`), `hasArrow`, `icon` (node di depan teks), `className`. `href` berawalan `/` memakai `next/link`.
- **`Icon`** (`icon.component.jsx`): ikon SVG inline. Props `name`, `className`. Ikon baru ditambahkan ke `ICON_PATHS`.
- **`SectionHeader`**, **`Eyebrow`**, **`TitleLines`**: header section (eyebrow, judul per baris dengan aksen, paragraf dua kolom).
- **`PageIntro`**: pembuka halaman dalam (breadcrumb, eyebrow, `h1`, deskripsi, `children`). Props `content {breadcrumb, eyebrow, title, description}` dan beberapa `*ClassName`.
- **`FramedImage`**: gambar dengan blok bayangan dan garis aksen. Tinggi desktop lewat variabel CSS `--frame-height`.
- **`ClosingCta`**: section ajakan di akhir halaman. Props `content {image, title, paragraphs, actions, footnote?, contacts?}`, `theme` (`navy`/`blue`), `isImageLeft`, `className`. Untuk gambar di kanan, `content.backdrop {left, right}` (warna tepi gambar, 11 titik dari atas ke bawah) membuat latar menyatu dengan gambar persegi; perbarui jika gambar diganti. `isImageWide` untuk gambar latar melebar 3:2 di belakang teks (dipakai FAQ); warna latarnya ada di konstanta `WIDE_*`.
- **`SiteHeader`**, **`SiteFooter`**: dirender di `src/app/layout.js`; jangan diulang di halaman. Menu aktif mengikuti pathname.
- **`WhatsappFloatingButton`**: tombol WhatsApp mengambang di pojok kanan bawah, label muncul saat hover atau fokus keyboard. Dirender di `layout.js`; teks dan link di `floatingWhatsapp` (`site.data.js`).
- **`PageEffects`** (`page-effects.component.jsx`): client component yang membungkus isi `<body>` di `layout.js`. Menjalankan `useSmoothScroll` (Lenis), `useTitleReveal` dan `useContentReveal` (GSAP) serta `MotionConfig reducedMotion="user"`. Jangan dirender ulang di halaman.
- **`MotionCard`** (`motion-card.component.jsx`): pembungkus kartu dengan animasi masuk saat terlihat dan hover terangkat (Motion). Props `as` (`div`/`li`/`article`/`aside`/`figure`), `index` (jeda bertahap, `index % 3`), `isHoverable` (default `true`), `className`, sisanya diteruskan ke elemen. Dipakai sebagai pengganti elemen kartu, bukan tambahan pembungkus. Hover Motion tidak aktif di layar sentuh; kartu portofolio memakai `isHoverable={false}`.
- **Hook global** (`src/hooks/`): `useSmoothScroll` (`use-smooth-scroll.hook.js`, Lenis dijalankan dari ticker GSAP, tidak aktif jika `prefers-reduced-motion`) `useTitleReveal` (`use-title-reveal.hook.js`, GSAP ScrollTrigger pada `main h1, main h2`), dan `useContentReveal` (`use-content-reveal.hook.js`, teks `main p, main h3` dan gambar `main img`; melewati elemen di dalam `MotionCard`, gambar yang sudah terlihat saat dimuat, dan elemen tersembunyi). Hook animasi dijalankan ulang tiap pergantian halaman. Utility global: belum ada.
- **API client:** `apiClient` (`src/services/api-client.js`): axios, `baseURL` `/api`, timeout 60 detik.
- **Validasi:** `src/schemas/quotation.schema.js`: `createQuotationSchema({ minTargetDate })`, `getFieldErrors(issues)`, `IMAGE_TYPES`, `MAX_FILE_SIZE_MB`, `MAX_TOTAL_FILE_SIZE_BYTES`, `FILE_FIELDS`. Error per field: `{ [namaField]: pesan }`.
- **Token desain** (`@theme` di `src/app/globals.css`): `--font-sans` (Manrope); warna `brand`, `brand-strong`, `brand-light`, `brand-tint`, `ink`, `copy`, `muted`, `surface`, `line`, `border`, `navy`, `navy-soft`, `night`; `--shadow-float`. Utility `container-page` (konten 1200px) dan `scrollbar-none`. Hanya tema terang.
- **Aset:** logo (`public/logo-pelipack-hd.png`, `logo-pelipack-w-hd.png`) dan gambar home di `public/hero-section/`, `public/about-us-section/`. `file.svg`, `globe.svg`, `window.svg` bawaan starter. Ikon situs (`src/app/favicon.ico`, `icon.png`, `apple-icon.png`) dibuat dari simbol logo Pelipack.
- **SEO:** `src/app/sitemap.js` (`/sitemap.xml`; halaman baru ditambahkan ke `ROUTES`) dan `src/app/robots.js` (`/robots.txt`, `/api/` tidak diindeks). Alamat situs dari `siteUrl` di `site.data.js`.

### Generator: `plopfile.mjs` (opsional)

Dipertahankan atas keputusan user. Tidak wajib dipakai.

- **Command:** `npm run gen:feat`, `gen:init`, `gen:comp`. Argumen: satu prompt nama (`gen:init` tidak memakai jawabannya).
- **Output:** semua action bertipe `add` tanpa template, sehingga menghasilkan file kosong.
- **Penyimpangan dari `coding-conventions.md`:**
  - `gen:init` menaruh folder global di dalam `src/app/`, bukan di `src/`.
  - `gen:comp` memakai `_partials/` dan `_action/` serta nama `partials_x`, `hooks_x` (snake_case).
  - `gen:feat` memakai nama contoh yang di-hardcode (`ProductCard`, `auth.store`), banyak tanpa ekstensi, dan membuat semua layer sekaligus.
- **Jika dipakai:** ikuti aturan generator di bagian 1, lalu sesuaikan lokasi, nama, dan ekstensi hasilnya dengan `coding-conventions.md`. Hapus tidaknya folder atau file berlebih mengikuti persetujuan user. Membuat file manual juga boleh.
