# Technology Stack — Frontend

## 1. Stack Aktual

Versi = yang terpasang menurut lockfile.

| Komponen        | Teknologi dan versi                       | Sumber           | Catatan |
| --------------- | ----------------------------------------- | ---------------- | ------- |
| Framework       | Next.js 16.4.6, React 19.2.3              | existing         | App Router, Turbopack, React Compiler aktif |
| Bahasa          | JavaScript (ESM)                          | existing         | alias `@/*` → `src/*` |
| Styling         | Tailwind CSS 4.2.1                        | existing         | via `@tailwindcss/postcss`; token di `@theme` pada `src/app/globals.css` |
| Font            | Manrope (`next/font/google`)              | desain           | build butuh akses ke Google Fonts jika belum ter-cache |
| Animasi         | GSAP 3.15.1 + ScrollTrigger, Motion 14.14.0, Lenis 1.3.30 | ditambahkan | GSAP: judul muncul saat discroll; Motion: animasi masuk dan hover kartu; Lenis: smooth scroll. Semua client-side, lihat `existing-resources.md` |
| HTTP            | axios 1.21.1                              | existing         | satu instance di `src/services/api-client.js` |
| Validasi        | Zod 4.6.7                                 | ditambahkan      | `src/schemas/quotation.schema.js` |
| State           | `useState` lokal                          | existing         | Zustand belum terpasang |
| Lint            | ESLint 9.39.3, `eslint-config-next` 16.4.6 | existing        | `core-web-vitals`; jaga versi config selaras dengan Next.js |
| Generator       | plop 4.0.5                                | existing         | opsional, lihat `existing-resources.md` |
| Test            | belum ditentukan                          | -                | belum ada framework maupun script |
| Package manager | npm (`package-lock.json`)                 | existing         | Node.js >= 20.9.0 |
| Hosting         | belum ditentukan                          | -                | |

## 2. Aturan Dependency dan Environment

- Cek yang sudah ada, native API, dan fitur framework dulu. Zod untuk validasi form; Zustand hanya saat ada state lintas halaman.
- Ikuti npm dan lockfile. Jangan ganti library karena preferensi. Perhatikan ukuran bundle.
- Server Component default.
- Jangan konversi ke TypeScript tanpa persetujuan.
- `NEXT_PUBLIC_*` terkirim ke browser: tanpa secret. Saat variabel pertama dibutuhkan, buat `.env.example` tanpa nilai rahasia. Saat ini belum ada variabel.
