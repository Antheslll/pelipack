# Database Safety

AI memeriksa, merancang, dan menyiapkan. User yang mengeksekusi migration, seeding, operasi destruktif, dan recovery.

## 1. Periksa Dulu

Tabel, kolom, relasi, constraint, index, migration, dan data terkait sebelum mengubah. Pahami dampaknya ke aplikasi. Jangan berasumsi.

## 2. Migration dan Seeder

- Boleh: membuat, mengubah, dan menyiapkan file; menjaga urutan dan konsistensi schema; menjelaskan perubahan; menyiapkan command untuk user.
- DILARANG menjalankan migration atau seeder: semua environment, semua mekanisme (terminal, script, package command, CLI, container, otomatisasi), termasuk command yang memicunya tidak langsung. Berlaku meski user mengizinkan.

## 3. Operasi Destruktif

DROP, TRUNCATE, bulk DELETE, reset, rollback, restore, recovery: hanya disiapkan sebagai script untuk user, dengan penjelasan operasi, environment, data terdampak, dan risiko. Menyiapkan script khusus destruktif butuh persetujuan dulu; persetujuan menyiapkan bukan izin menjalankan.

## 4. Perubahan Data

INSERT, UPDATE, DELETE boleh jika terkait task dan bukan destruktif. Periksa kondisi WHERE, relasi, dan cakupan. Perubahan yang berpotensi menghapus atau merusak data banyak: jangan eksekusi, siapkan query dan jelaskan.

## 5. Environment dan Credential

Identifikasi environment; jangan anggap development. Production = risiko tertinggi. Jangan ubah koneksi atau credential; jangan baca dari file environment. Konfigurasi baru: informasikan ke user.

## 6. Query

ORM atau parameterized query. Transaksi untuk konsistensi multi-perubahan. Perhatikan locking, race condition, index, efisiensi, konsistensi relasi.

## 7. Backup

Jangan anggap backup ada atau operasi bisa dipulihkan sebelum diverifikasi. Jelaskan risiko kehilangan data. Instruksi backup dan restore untuk user.

## 8. Di Luar Scope

Masalah database lain: laporkan sebagai rekomendasi. Jika menghambat task: jelaskan, tunggu arahan.
