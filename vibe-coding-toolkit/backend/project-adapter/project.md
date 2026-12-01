# PROJECT — Backend Adapter

Peta dokumentasi spesifik proyek backend. Baca ini dulu, lalu dokumen sesuai task. Prioritas konflik: `global-toolkit/global.md` bagian 4.

## 1. Prinsip

1. Project Brief menentukan tujuan, teknologi, dan batasan.
2. Periksa source code sebelum mengubah. Kode menentukan kondisi aktual.
3. `coding-conventions.md` adalah standar struktur dan naming. Kode yang menyimpang = legacy.
4. Teknologi familiar di `technology-stack.md` adalah preferensi.
5. Pakai resource yang ada (`existing-resources.md`) sebelum membuat baru.

## 2. Dokumen

```text
project.md
architecture/project-overview.md   tujuan, fitur, komponen, batasan
architecture/folder-structure.md   direktori dan service
architecture/application-flow.md   request flow, data flow, antarservice
technology-stack.md
coding-conventions.md
existing-resources.md
```

## 3. Navigasi per Task

| Task                                       | Dokumen                                                                       |
| ------------------------------------------ | ----------------------------------------------------------------------------- |
| Endpoint, fitur                            | project-overview, folder-structure, coding-conventions, existing-resources   |
| Database                                   | technology-stack, application-flow, Global database-safety, security-rules   |
| Auth, payment, upload, data sensitif, integrasi | application-flow, existing-resources, Global security-rules (+ database-safety) |
| Debugging                                  | application-flow, folder-structure, Global error-handling                    |
| Testing                                    | Global testing-standards, coding-conventions, application-flow               |
| Review, refactoring                        | Global code-quality, general-rules, coding-conventions                       |
| Infrastruktur, deployment                  | technology-stack, project-overview, Global security-rules                    |

Perubahan alur atau integrasi: tambah `application-flow.md`.

## 4. Pemeliharaan

Perubahan arsitektur, struktur, stack, konvensi, resource, atau alur → perbarui dokumen terkait sesuai kondisi aktual. Belum pasti → "belum ditentukan".
