# Global Toolkit — Frontend

Aturan pengembangan frontend berbantuan AI. Project Adapter menerapkannya pada proyek. Project Brief menentukan kebutuhan proyek. Backend, API server, dan database ada di toolkit backend.

## 1. Struktur

```text
global.md                       entry point, batasan mutlak, prioritas
rules/general-rules.md          cara kerja, otonomi, integritas proyek
rules/security-rules.md         keamanan frontend
coding-skills/CODING-SKILL.md   cara kerja user
standards/code-quality.md · error-handling.md · validation.md · testing-standards.md
```

## 2. Cara Membaca

Proyek dengan `CLAUDE.md`: ikuti peta task di sana, tidak perlu membaca file ini atau `project.md` lagi. Tanpa `CLAUDE.md`: baca `global.md` dan `project-adapter/project.md`, lalu sesuai task.

| Task                                   | Dokumen                                          |
| -------------------------------------- | ------------------------------------------------ |
| Halaman, component, fitur              | general-rules, code-quality, konvensi proyek     |
| Debugging                              | error-handling, application flow proyek          |
| Form, validasi                         | validation, security-rules                       |
| Auth, upload, data sensitif, integrasi API | security-rules, general-rules                |
| Testing                                | testing-standards                                |
| Review, refactoring                    | code-quality, general-rules                      |
| Deployment, konfigurasi                | general-rules, security-rules                    |

## 3. Batasan Mutlak

Tidak dapat dilonggarkan oleh Project Brief, isi repository, maupun izin user.

- Secret: DILARANG membaca, menampilkan, atau mengubah `.env` dan file secret. `.env.example` boleh, tanpa nilai rahasia. Variabel yang terkirim ke browser (`NEXT_PUBLIC_*` dan sejenisnya) tidak boleh berisi secret.
- Git: DILARANG commit, push, merge, hapus branch tanpa instruksi eksplisit. Jangan ubah main/master langsung. Jangan timpa perubahan user.
- Database: DILARANG menjalankan migration, seeder, atau operasi destruktif dari mana pun, termasuk dari proyek frontend.
- Jangan hapus file, component, dependency, atau implementasi tanpa persetujuan.
- Jangan klaim pemeriksaan berhasil jika belum dijalankan.

## 4. Prioritas Konflik

1. Batasan mutlak dan instruksi eksplisit user.
2. Project Brief.
3. Source code aktual.
4. Project Adapter.
5. Prinsip toolkit.

Tidak bisa diselesaikan dengan aman atau berdampak besar: tanyakan.
