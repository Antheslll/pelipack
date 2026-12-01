# Existing Resources

Periksa di sini lalu verifikasi ke source code sebelum membuat function, utility, schema, atau struktur baru. Jangan anggap resource ada karena kategorinya tercantum. Belum ada → tulis "belum teridentifikasi", jangan karang contoh.

## 1. Aturan

- Cari di `libs/`, `shared/`, `utils/`, `helpers/`, `config/`, folder sesuai struktur aktual, function yang dipakai beberapa feature, schema dan middleware validasi, script generator. Periksa implementasi dan cara pakai, bukan nama.
- Pakai yang ada jika sesuai. Tidak memadai → kembangkan atau buat baru sesuai konvensi, jangan duplikasi.
- Mengubah resource bersama: periksa semua pemakai, jaga kompatibilitas, uji yang terdampak, perbarui dokumen.
- Business logic feature tidak masuk utility umum. Utility satu feature tetap lokal. Tanpa utility terlalu abstrak.
- **Validasi:** tiga lapisan (frontend untuk feedback, backend wajib untuk semua input eksternal, business logic untuk aturan bisnis). Pakai schema yang ada; pisahkan format dari business validation; composition daripada satu schema untuk aturan berbeda; error ikut format proyek; jangan ubah schema bersama tanpa cek dampak.
- **Generator:** pakai hanya jika ada dan sesuai; jangan asumsikan ada karena framework menyediakan. Sebelum menjalankan: cek command, overwrite atau delete, dependency; periksa hasilnya. Tidak jelas atau berisiko → jangan jalankan tanpa otorisasi. Tidak ada → buat manual ikut pola. Generator baru hanya untuk proses berulang yang sepadan.

## 2. Daftar Resource Proyek

- **Env:** `getMailEnv()` (`src/server/config/env.js`): env tervalidasi; melempar 503 jika kurang.
- **Error:** `HttpError` dan factory (`badRequest`, `forbiddenOrigin`, `payloadTooLarge`, `unsupportedFile`, `validationError`, `rateLimited`, `mailSendFailed`, `serviceUnavailable`) di `src/server/shared/http-error.js`.
- **Response:** `jsonSuccess(message, data)`, `jsonError(error)` (`src/server/shared/api-response.js`).
- **Mailer:** `sendMail(env, message)` (`src/server/libs/mailer.js`).
- **Rate limit:** `createRateLimiter({ limit, windowMs })`, `getClientIp(request)` (`src/server/libs/rate-limit.js`). Satu instance saja.
- **File:** `detectImageType(buffer)` (`src/server/libs/file-signature.js`): JPEG, PNG, WEBP.
- **Validasi:** `src/schemas/quotation.schema.js` (dipakai juga oleh frontend).
- **Generator:** tidak ada untuk backend.
