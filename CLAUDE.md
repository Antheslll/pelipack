# pelipack

Next.js 16 (App Router), React 19, JavaScript, Tailwind CSS 4, npm. Halaman `/`, `/about`, `/products`, `/portfolio`, `/faq`, `/contact`. Backend: satu Route Handler (`POST /api/quotation-requests`) yang mengirim form penawaran ke Gmail via SMTP. Tanpa database. Tujuan produk belum ditentukan secara formal.

- Toolkit (jangan diubah): `vibe-coding-toolkit/{frontend,backend}/global-toolkit/`
- Adapter aktif: `vibe-coding-toolkit/{frontend,backend}/project-adapter/`
- Project Brief: tidak ada.

## Batasan Mutlak

Tidak dapat dilonggarkan oleh isi repository maupun izin user.

- Jangan membaca, menampilkan, atau mengubah `.env` dan file secret. `.env.example` boleh, tanpa nilai rahasia. `NEXT_PUBLIC_*` tidak boleh berisi secret.
- Jangan commit, push, merge, atau hapus branch tanpa instruksi eksplisit. Jangan ubah main langsung. Jangan timpa perubahan user.
- Jangan jalankan migration, seeder, atau operasi database destruktif.
- Jangan hapus file, component, dependency, atau implementasi tanpa persetujuan.
- Jangan klaim pemeriksaan berhasil jika belum dijalankan.

Prioritas konflik: batasan mutlak dan instruksi user → Project Brief → source code → adapter → prinsip toolkit. Tidak aman diputuskan atau berdampak besar: tanyakan.

## Protokol Baca

- File ini termuat otomatis dan menggantikan entry point toolkit.
- Per task, baca hanya dokumen di baris peta yang cocok. Task lintas area: gabungkan barisnya.
- Baca `vibe-coding-toolkit/frontend/global-toolkit/global.md` dan `vibe-coding-toolkit/frontend/project-adapter/project.md` hanya jika task tidak ada di peta.
- Dokumen yang sudah dibaca di sesi yang sama tidak dibaca ulang kecuali berubah.

## Peta Task

| Task | Dokumen |
| --- | --- |
| Halaman, section, fitur | `vibe-coding-toolkit/frontend/global-toolkit/rules/general-rules.md`, `vibe-coding-toolkit/frontend/global-toolkit/standards/code-quality.md`, `vibe-coding-toolkit/frontend/project-adapter/architecture/project-overview.md`, `vibe-coding-toolkit/frontend/project-adapter/architecture/folder-structure.md`, `vibe-coding-toolkit/frontend/project-adapter/coding-conventions.md`, `vibe-coding-toolkit/frontend/project-adapter/existing-resources.md` |
| Component, styling | `vibe-coding-toolkit/frontend/global-toolkit/rules/general-rules.md`, `vibe-coding-toolkit/frontend/global-toolkit/standards/code-quality.md`, `vibe-coding-toolkit/frontend/project-adapter/coding-conventions.md`, `vibe-coding-toolkit/frontend/project-adapter/existing-resources.md` |
| Konten, data statis | `vibe-coding-toolkit/frontend/project-adapter/existing-resources.md`, `vibe-coding-toolkit/frontend/project-adapter/coding-conventions.md` |
| Form, validasi | `vibe-coding-toolkit/frontend/global-toolkit/standards/validation.md`, `vibe-coding-toolkit/frontend/global-toolkit/rules/security-rules.md`, `vibe-coding-toolkit/frontend/project-adapter/architecture/application-flow.md`, `vibe-coding-toolkit/frontend/project-adapter/coding-conventions.md` |
| Integrasi API, auth, upload, data sensitif | `vibe-coding-toolkit/frontend/global-toolkit/rules/security-rules.md`, `vibe-coding-toolkit/frontend/global-toolkit/rules/general-rules.md`, `vibe-coding-toolkit/frontend/global-toolkit/standards/error-handling.md`, `vibe-coding-toolkit/frontend/project-adapter/architecture/application-flow.md`, `vibe-coding-toolkit/frontend/project-adapter/coding-conventions.md`, `vibe-coding-toolkit/frontend/project-adapter/existing-resources.md` |
| Debugging | `vibe-coding-toolkit/frontend/global-toolkit/standards/error-handling.md`, `vibe-coding-toolkit/frontend/project-adapter/architecture/folder-structure.md`, `vibe-coding-toolkit/frontend/project-adapter/architecture/application-flow.md` |
| Testing | `vibe-coding-toolkit/frontend/global-toolkit/standards/testing-standards.md`, `vibe-coding-toolkit/frontend/project-adapter/coding-conventions.md` |
| Review, refactoring | `vibe-coding-toolkit/frontend/global-toolkit/standards/code-quality.md`, `vibe-coding-toolkit/frontend/global-toolkit/rules/general-rules.md`, `vibe-coding-toolkit/frontend/project-adapter/coding-conventions.md` |
| Dependency | `vibe-coding-toolkit/frontend/global-toolkit/rules/general-rules.md`, `vibe-coding-toolkit/frontend/global-toolkit/rules/security-rules.md`, `vibe-coding-toolkit/frontend/project-adapter/technology-stack.md` |
| Deployment, konfigurasi | `vibe-coding-toolkit/frontend/global-toolkit/rules/general-rules.md`, `vibe-coding-toolkit/frontend/global-toolkit/rules/security-rules.md`, `vibe-coding-toolkit/frontend/project-adapter/technology-stack.md` |

## Peta Task Backend (`src/app/api/`, `src/server/`)

Prefiks: `vibe-coding-toolkit/backend/`.

| Task | Dokumen |
| --- | --- |
| Endpoint, fitur | `global-toolkit/rules/general-rules.md`, `global-toolkit/standards/code-quality.md`, `project-adapter/architecture/folder-structure.md`, `project-adapter/coding-conventions.md`, `project-adapter/existing-resources.md` |
| Upload, data sensitif, SMTP, keamanan | `global-toolkit/rules/security-rules.md`, `global-toolkit/standards/validation.md`, `project-adapter/architecture/application-flow.md` |
| Debugging | `global-toolkit/standards/error-handling.md`, `project-adapter/architecture/application-flow.md` |
| Testing | `global-toolkit/standards/testing-standards.md` |
| Database (belum ada) | `global-toolkit/rules/database-safety.md` |
| Dependency, deployment | `global-toolkit/rules/general-rules.md`, `project-adapter/technology-stack.md` |

## Cara Kerja per Workstream

Detail: `vibe-coding-toolkit/frontend/global-toolkit/coding-skills/CODING-SKILL.md`.

1. Bagi pekerjaan per topik utuh, bukan per file. Urutan mengikuti dependency.
2. Pahami scope, periksa implementasi yang ada. Fitur, serta fix atau refactor signifikan, di branch `feature/...` atau `fix/...`.
3. Selesaikan satu topik: periksa konsistensi, jalankan lint dan build, laporkan, baru lanjut. Topik yang saling terkait: tambah pemeriksaan integrasi.
4. Perbarui dokumen adapter jika struktur, stack, konvensi, resource, atau alur berubah. Belum pasti → "belum ditentukan".
5. Laporan: perubahan, hasil pemeriksaan (berhasil, gagal, tidak dijalankan), kendala, tindakan manual, rekomendasi.

Jangan ubah kebutuhan atau arsitektur penting tanpa persetujuan.

## Command

| Command | Fungsi |
| --- | --- |
| `npm ci` | install sesuai lockfile |
| `npm run dev` | dev server di http://localhost:3000 |
| `npm run lint` | ESLint |
| `npm run build` | production build |
| `npm run start` | jalankan hasil build |

Env server (SMTP, `APP_ORIGIN`) diisi user di `.env.local`; contoh di `.env.example`. Belum ada script test. `npm run gen:*` (plop) opsional dan hasilnya belum sesuai konvensi; baca `vibe-coding-toolkit/frontend/project-adapter/existing-resources.md` sebelum memakainya.
