# PROJECT — Frontend Adapter

Peta dokumentasi frontend pelipack. Sesi dengan `CLAUDE.md` memakai peta task di sana; baca file ini hanya jika task tidak ada di peta. Prioritas konflik: `global-toolkit/global.md` bagian 4.

## 1. Prinsip

1. Project Brief tidak ada. Tujuan dan kebutuhan ditentukan oleh instruksi user.
2. Periksa source code sebelum mengubah. Kode menentukan kondisi aktual.
3. `coding-conventions.md` adalah standar struktur dan naming. Kode yang menyimpang = legacy.
4. Stack aktual ada di `technology-stack.md`.
5. Pakai resource yang ada (`existing-resources.md`) sebelum membuat baru.

## 2. Dokumen

```text
project.md
architecture/project-overview.md   tujuan, halaman, komponen, batasan
architecture/folder-structure.md   direktori
architecture/application-flow.md   alur data dan integrasi API
technology-stack.md
coding-conventions.md
existing-resources.md
```

## 3. Navigasi per Task

| Task                         | Dokumen                                                                     |
| ---------------------------- | --------------------------------------------------------------------------- |
| Halaman, section, fitur      | project-overview, folder-structure, coding-conventions, existing-resources |
| Component, styling           | coding-conventions, existing-resources                                     |
| Konten, data statis          | existing-resources                                                         |
| Form, integrasi API          | application-flow, Global validation, security-rules                        |
| Debugging                    | folder-structure, application-flow, Global error-handling                  |
| Testing                      | Global testing-standards, coding-conventions                               |
| Review, refactoring          | Global code-quality, coding-conventions                                    |
| Dependency, deployment       | technology-stack, Global security-rules                                    |

## 4. Pemeliharaan

Perubahan struktur, stack, konvensi, resource, atau alur → perbarui dokumen terkait sesuai kondisi aktual. Belum pasti → "belum ditentukan".
