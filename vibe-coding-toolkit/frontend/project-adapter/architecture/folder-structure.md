# Folder Structure

Struktur aktual repository, mengikuti `coding-conventions.md`.

```text
src/app/                        App Router: layout.js (header dan footer), page.js, globals.css, favicon.ico
src/app/_components/            component milik halaman home (`/`)
src/app/_data/                  konten, link, dan path gambar halaman home
src/app/about|products|portfolio|faq/   feature: page.js, _components/, _data/
src/app/products/finishing/             sub-halaman: page.js, _components/, _data/
src/app/contact/                feature: page.js, _components/, _data/, _hooks/, _services/
src/app/api/, src/server/       backend (lihat adapter backend)
src/schemas/                    schema Zod bersama frontend dan backend
src/services/                   API client (api-client.js)
src/components/                 component yang dipakai ≥2 feature
src/data/                       data global (site.data.js, quotation-options.data.js)
public/                         aset statis: logo, gambar home, dan SVG bawaan starter yang tidak dipakai
vibe-coding-toolkit/frontend/   global-toolkit (jangan diubah) dan project-adapter
.claude/                        permission Claude Code
```

Konfigurasi di root: `next.config.mjs`, `jsconfig.json` (alias `@/*` → `src/*`), `eslint.config.mjs`, `postcss.config.mjs`, `plopfile.mjs` (generator opsional, lihat `existing-resources.md`).

## Lokasi File Baru

- **Route dan feature:** `src/app/<feature>/`. Resource milik feature di folder `_` di dalamnya.
- **Global** (hanya jika dipakai ≥2 feature): `src/components/`, `src/hooks/`, `src/services/`, `src/store/`, `src/types/`, `src/data/`. Sejajar dengan `src/app/`, bukan di dalamnya.
- `src/components/` dan `src/data/` sudah ada; direktori global lain dibuat saat dibutuhkan. Tanpa folder kosong.
- Nama folder route berbahasa Inggris, sesuai konvensi penamaan.
- **Memindahkan file:** periksa dampak ke import, dependency, dan integrasi dulu.

Perbarui saat direktori utama, struktur feature, atau lokasi file penting berubah.
