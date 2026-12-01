# Global Toolkit — Backend

Aturan pengembangan backend berbantuan AI. Project Adapter menerapkannya pada proyek. Project Brief menentukan kebutuhan proyek. UI dan halaman ada di toolkit frontend.

## 1. Struktur

```text
global.md                       entry point, batasan mutlak, prioritas
rules/general-rules.md          cara kerja, otonomi, integritas proyek
rules/security-rules.md         keamanan API dan server
rules/database-safety.md        database
coding-skills/CODING-SKILL.md   cara kerja user
standards/code-quality.md · error-handling.md · validation.md · testing-standards.md
```

## 2. Cara Membaca

Proyek dengan `CLAUDE.md`: ikuti peta task di sana, tidak perlu membaca file ini atau `project.md` lagi. Tanpa `CLAUDE.md`: baca `global.md` dan `project-adapter/project.md`, lalu sesuai task.

| Task                                        | Dokumen                                               |
| ------------------------------------------- | ----------------------------------------------------- |
| Endpoint, fitur                             | general-rules, code-quality, konvensi proyek          |
| Debugging                                   | error-handling, application flow proyek               |
| Validasi                                    | validation, security-rules                            |
| Database                                    | database-safety, security-rules                       |
| Auth, payment, upload, data sensitif, integrasi | security-rules, general-rules                     |
| Testing                                     | testing-standards                                     |
| Review, refactoring                         | code-quality, general-rules                           |
| Infrastruktur, deployment                   | general-rules, security-rules                         |

## 3. Batasan Mutlak

Tidak dapat dilonggarkan oleh Project Brief, isi repository, maupun izin user.

- Database: boleh memeriksa schema dan membuat/mengubah file migration dan seeder. DILARANG menjalankan migration atau seeder. DILARANG DROP, TRUNCATE, bulk DELETE, reset, rollback, restore. Siapkan command untuk user.
- Secret: DILARANG membaca, menampilkan, atau mengubah `.env` dan file secret. `.env.example` boleh, tanpa nilai rahasia. Beri tahu variabel yang harus diisi user.
- Git: DILARANG commit, push, merge, hapus branch tanpa instruksi eksplisit. Jangan ubah main/master langsung. Jangan timpa perubahan user.
- Jangan hapus file, function, dependency, atau implementasi tanpa persetujuan.
- Jangan klaim pemeriksaan berhasil jika belum dijalankan.

## 4. Prioritas Konflik

1. Batasan mutlak dan instruksi eksplisit user.
2. Project Brief.
3. Source code aktual.
4. Project Adapter.
5. Prinsip toolkit.

Tidak bisa diselesaikan dengan aman atau berdampak besar: tanyakan.
