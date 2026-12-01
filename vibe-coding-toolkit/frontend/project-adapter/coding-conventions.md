# Coding Conventions — Frontend

Standar struktur, naming, layer, dan pola untuk Next.js App Router dengan JavaScript. Kode yang menyimpang adalah legacy: laporkan, jangan ditiru, rapikan atas persetujuan user.

## 1. Prinsip

- **Satu layer satu tanggung jawab.** Jangan campur UI dengan business logic, state dengan API call, validasi dengan proses.
- **Local before global.** Resource milik feature. Global hanya jika dipakai ≥2 feature dan tanggung jawabnya umum.
- **Private boundary.** Folder `_` milik feature: relative import saja, tidak diimpor feature lain. Folder `_` juga bukan route.
- Tanpa circular import. Pisahkan file per tanggung jawab; jangan pecah berlebihan.

## 2. Struktur

```text
src/
├── app/          App Router
├── components/   UI global
├── hooks/        hook global
├── services/     HTTP global, shared API client
├── store/        state lintas feature
├── types/
└── data/         static global

src/app/<feature>/
├── _components/
├── _hooks/
├── _actions/     business orchestration
├── _services/    API feature
├── _store/
├── _types/
├── _data/
├── <domain>.schema.js
└── page.js
```

Alur proyek ini: `Component → Hook → Service → API client` (keputusan user; normalisasi error di service). Layer Action hanya ditambahkan jika ada orkestrasi bisnis lintas service. Schema yang dipakai frontend dan backend ada di `src/schemas/`. Store: state saja, diperbarui hook atau action, tidak memanggil API. Folder dibuat hanya saat dibutuhkan. Import lintas area memakai alias `@/`.

## 3. Naming

- File dan folder `kebab-case`, bahasa Inggris. `camelCase` untuk variable dan function; boolean `is/has/can/should`; function berawalan kata kerja (`handle`, `get/find`, `create/update/remove`, `validate`). Component `PascalCase`. Hindari nama generik.
- Ekstensi: `.jsx` untuk file berisi JSX, `.js` untuk lainnya. File khusus framework tetap `.js` mengikuti yang ada (`page.js`, `layout.js`).

| Layer     | Pola                             | Contoh                               |
| --------- | -------------------------------- | ------------------------------------ |
| Component | `<name>.component` named export  | `category-image-field.component.jsx` |
| Hook      | `use-<name>.hook`                | `use-create-category.hook.js`        |
| Service   | `<http-verb>-<resource>-service` | `post-customer-address-service.js`   |
| Action    | `<business-verb>-<domain>`, function `camelCase` | `create-customer-address.js` (`createCustomerAddress`) |
| Store     | `<domain>.store`                 | `auth.store.js`                      |
| Types     | `<domain>.types` (JSDoc typedef) | `customer-address.types.js`          |
| Schema    | `<domain>.schema`                | `login.schema.js`                    |
| Data      | `<domain>.data`                  | `projects.data.js`                   |

File yang diwajibkan framework (`page.js`, `layout.js`) memakai default export sesuai aturan framework.

## 4. Tanggung Jawab Layer

- **Page:** layout, state halaman, menghubungkan component dan hook. Bukan tempat proses bisnis dan API.
- **Component:** render, props masuk, callback keluar, state lokal UI saja. Props deskriptif; controlled jika parent mengontrol; jangan ubah data parent. `"use client"` hanya jika butuh state, event, browser API.
- **Hook:** state UI, lifecycle, side effect, menghubungkan UI ke action. Jangan bungkus function tanpa kebutuhan React.
- **Action:** panggil service, tangani error, normalisasi response, redirect jika pola proyek. Nama business verb (`create`, `fetch`), bukan HTTP verb.
- **Service:** HTTP saja: endpoint, payload, raw response. Tanpa business logic, toast, redirect.
- **API client:** satu instance (base URL, timeout, interceptor, auth header, normalisasi error). Tanpa duplikasi interceptor atau secret hardcoded.

## 5. Pola

- **Konten:** copy, link, path gambar, dan daftar item disimpan di `_data/` atau `data/` global, bukan hardcode di JSX.
- **Form state:** tanpa mutasi langsung; functional update; pisahkan original dan edited jika perlu deteksi perubahan; disabled/loading saat proses.
- **Zod** (jika dipasang): schema per feature, `safeParse`, kirim `validation.data`.
- **Kontrak API:** endpoint, method, payload, response, error, auth selaras dengan backend. Jangan ubah sepihak.
- **Upload:** `FormData` untuk multipart.
- **Styling:** token desain di `@theme` pada `src/app/globals.css`, bukan nilai arbitrer berulang.
- **Memoization:** React Compiler aktif; `useMemo`/`useCallback` manual hanya jika ada alasan jelas.

## 6. Sebelum Menerapkan Pola

Periksa implementasi serupa → tentukan layer → ikuti pola → jaga boundary feature. Jangan buat pola baru jika yang lama sesuai. Pola dokumen ≠ kode: cek apakah disengaja, tanyakan jika penting.
