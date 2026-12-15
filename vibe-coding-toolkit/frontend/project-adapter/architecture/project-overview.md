# Project Overview

Sumber: kondisi aktual repository. Project Brief tidak ada.

## Identitas

- **Nama:** pelipack (dari nama repository; `name` di `package.json` masih `fe-init`).
- **Deskripsi, tujuan, target user, konteks bisnis:** belum ditentukan.
- **Scope:** frontend saja. Backend dan database di luar scope.
- **UI/desain:** diberikan user per halaman. Tersedia: Home, Tentang Kami, Produk, Portofolio, FAQ, Hubungi Kami (referensi desktop 1440px; tampilan tablet dan mobile diturunkan saat implementasi).

## Fitur

| Route | Isi | Interaksi |
| --- | --- | --- |
| `/` | company profile | carousel material, pilihan finishing, accordion FAQ |
| `/about` | tentang perusahaan | - |
| `/products` | kategori, detail produk, material, finishing, panduan spesifikasi | pilihan finishing |
| `/products/finishing` | detail lima pilihan finishing (gambar belum diisi) | accordion FAQ |
| `/portfolio` | portofolio per brand | filter, panel detail, galeri, muat lebih banyak |
| `/faq` | 10 pertanyaan dalam 3 kategori | accordion, sorotan kategori aktif |
| `/contact` | informasi kontak dan form penawaran | validasi form, upload file (belum terkirim, lihat `application-flow.md`) |

Belum final:

- Gambar yang `src`-nya masih kosong tampil sebagai placeholder.
- Teks bertanda `TODO` di `_data/` (jawaban FAQ, deskripsi, data brand portofolio).
- Link `#` di home. Menu Industri dan Kapabilitas belum punya halaman sendiri.
- Tahun berdiri pada desain Tentang Kami bertentangan (1999 dan 1998).

## Komponen Sistem

| Komponen | Teknologi              | Tanggung jawab | Lokasi |
| -------- | ---------------------- | -------------- | ------ |
| Frontend | Next.js (App Router)   | UI             | `src/` |

Backend, auth, integrasi, dan storage: belum ditentukan.

## Batasan

- Business, performance, security, infrastructure, integrasi: belum ditentukan.
- Technology: Node.js >= 20.9.0 (syarat Next.js 16).
