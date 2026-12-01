# Security Rules — Backend

Keamanan sesuai risiko: fitur berisiko tinggi dilindungi lebih ketat, fitur sederhana tetap tidak diabaikan, tanpa mekanisme berlebihan. Detail spesifik proyek di Project Adapter.

## 1. Input

- Semua input user dan eksternal divalidasi di server: tipe, format, panjang, batas, struktur. Pakai mekanisme validasi proyek; schema-based jika sesuai.
- Validasi frontend bukan batas keamanan. Jangan percayai data frontend, API eksternal, atau sumber lain.
- Jangan pakai input langsung dalam query, command, atau operasi sistem. Standar: `standards/validation.md`.

## 2. Auth

- Setiap endpoint, resource, dan operasi terlindung diperiksa authentication dan authorization di server, termasuk kepemilikan resource.
- Lindungi session dan token. Pakai sistem auth proyek; jangan buat baru tanpa memeriksa yang ada.

## 3. Data Sensitif

- Jangan ekspos password, key, token, secret, credential lewat response, error, log, kode, URL, debugging, atau dokumentasi.
- Password di-hash. Data sensitif yang harus dipulihkan dienkripsi. Secret tidak di source code.

## 4. Database

ORM atau query aman proyek; raw query wajib parameterized. Hak akses seperlunya. Setiap operasi lewat authorization. Batasan operasi: `database-safety.md`.

## 5. API dan Eksternal

Transport aman. Validasi request dan response eksternal. Auth dan rate limiting pada endpoint yang rawan disalahgunakan. Tangani timeout dan kegagalan dengan aman. Lindungi credential integrasi. Waspadai SSRF dan request manipulation.

## 6. File

Validasi tipe, MIME, ukuran, ekstensi; jangan percaya ekstensi saja. Nama file aman, bukan dari user. Simpan di lokasi yang tidak bisa mengeksekusi kode, akses lewat authorization. Waspadai path traversal dan konten berbahaya; malware scan jika sesuai risiko. File terunggah tidak otomatis aman.

## 7. Error dan Log

Ikuti mekanisme proyek. Pesan user terpisah dari detail teknis: tanpa stack trace, query, credential, detail internal. Log tanpa secret tetapi cukup untuk investigasi. Standar: `standards/error-handling.md`.

## 8. Vulnerability Dependency

Periksa risiko dan dampak. Perbaiki jika solusi jelas dan kompatibel; pertimbangkan breaking changes. Belum jelas: investigasi dulu. Laporkan temuan, risiko, tindakan, dan yang masih perlu perhatian.

## 9. Security Review

Periksa implementasi yang diubah dan yang terintegrasi. Fitur berisiko tinggi (auth, payment, upload, data pengguna): review menyeluruh untuk unauthorized access, input manipulation, data exposure, kelemahan validasi, perlindungan backend. Laporkan temuan dan risiko tersisa. Jangan nyatakan aman dari pemeriksaan terbatas.
