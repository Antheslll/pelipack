# TASK: PROJECT INITIALIZATION

Inisialisasi proyek backend dengan Vibe Coding Toolkit (backend). Hanya inisiasi; jangan mengembangkan fitur.

**Toolkit:** `{{TOOLKIT_PATH}}`
**Project Brief:** `{{PROJECT_BRIEF}}`

## 1. Baca

Penuh, hanya saat inisiasi: `global-toolkit/global.md`, `global-toolkit/rules/*`, `global-toolkit/coding-skills/CODING-SKILL.md`, `project-adapter/project.md`, `project-adapter/coding-conventions.md`. Seluruh aturan, batasan mutlak, dan cara kerja saya ada di sana dan berlaku penuh.

Saat perlu: `technology-stack.md` (menentukan stack), `standards/*` (fondasi kode), `architecture/*` dan `existing-resources.md` (template dokumentasi).

`global-toolkit/` tidak diubah. `project-adapter/` adalah template untuk diadaptasi. Pakai nama file persis seperti di disk. Rujukan ke dokumen yang tidak ada: catat, jangan karang.

## 2. Analisis

Baca Brief. Periksa repository read-only: git, manifest, struktur, entry point, `.env.example`, dokumentasi, resource yang bisa dipakai ulang. Tentukan kondisi: baru / sudah ada implementasi / ada starter template / ada repo lain yang bisa dipakai ulang.

Template atau repo eksternal: cek kesesuaian teknologi, arsitektur, implementasi lewat inspeksi remote atau clone ke direktori sementara di luar proyek. Jangan clone ke proyek sebelum sesuai.

Stack: ikuti Brief; belum ditentukan → aturan `technology-stack.md`. Struktur dan naming: konvensi toolkit adalah standar; repo yang menyimpang = legacy.

**Gerbang:** keputusan blocking (stack utama, arsitektur, repo eksternal, struktur repo yang menyimpang dari konvensi) → ajukan semua dalam satu pesan dengan rekomendasi, tunggu jawaban sebelum perubahan struktural. Asumsi kecil cukup dicatat.

## 3. Fondasi (jika dibutuhkan)

Repo dengan implementasi: buat branch kerja dulu. Siapkan hanya yang dibutuhkan workstream pertama: struktur, konfigurasi, dependency inti, entry point, `.env.example`, fondasi database, shared foundation (error, response, validasi, API client). Pakai ulang yang ada. Tanpa fitur, folder kosong, atau tooling yang belum dibutuhkan. Verifikasi dengan install, lint, build, test yang aman.

## 4. Context

- Adapter aktif: toolkit di dalam repo → adaptasi `project-adapter/` di tempat; di luar → buat di `docs/project-adapter/`, template master tidak disentuh; sudah ada → perbarui.
- Isi dengan kondisi aktual: `project-overview.md`, stack aktual di `technology-stack.md`, `folder-structure.md`, daftar di `existing-resources.md`. Belum pasti → "belum ditentukan". Bagian template yang tidak relevan dihapus.
- `CLAUDE.md` di root, ≤80 baris: identitas proyek, lokasi toolkit/adapter/Brief, batasan mutlak ringkas, peta task → path lengkap dokumen toolkit dan adapter per task, protokol baca, cara kerja per workstream, command (migration/seeder berlabel "dijalankan oleh user"). Jangan import atau salin toolkit utuh.
- Protokol baca di `CLAUDE.md` untuk sesi berikutnya: `CLAUDE.md` termuat otomatis dan menggantikan entry point; per task baca hanya dokumen di baris peta yang cocok (gabungkan baris untuk task lintas area); `global.md` dan `project.md` hanya jika task tidak ada di peta; dokumen yang sudah dibaca di sesi yang sama tidak dibaca ulang kecuali berubah.
- `.gitignore` mencakup `.env`. `.claude/settings.json` dengan `permissions.deny` untuk `.env` jika belum ada.

## 5. Laporan, lalu Berhenti

1. Kondisi proyek, keputusan stack dan struktur, alasannya.
2. Toolkit yang dibaca dan dilewati; temuan masalah toolkit.
3. Fondasi dan hasil verifikasi (berhasil / gagal + output / tidak dijalankan + alasan).
4. Dokumen dan `CLAUDE.md` yang dibuat atau diperbarui.
5. Tindakan manual saya: env, command migration/seeder, git.
6. Asumsi, keputusan yang masih butuh saya, rekomendasi workstream pertama.

Berhenti. Tunggu instruksi.
