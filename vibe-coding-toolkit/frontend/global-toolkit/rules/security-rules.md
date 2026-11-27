# Security Rules — Frontend

Keamanan sesuai risiko, tanpa mekanisme berlebihan. Frontend bukan batas keamanan: semua pemeriksaan penting tetap wajib di backend.

1. **Input dan render.** Validasi frontend hanya untuk usability. Jangan render HTML dari user atau API tanpa sanitasi (`dangerouslySetInnerHTML`, `innerHTML`). Jangan bangun URL atau redirect dari input tanpa memeriksa tujuannya.
2. **Auth.** Pemeriksaan akses di UI hanya menyembunyikan tampilan; otorisasi sebenarnya di server. Simpan token sesuai mekanisme proyek; utamakan cookie httpOnly daripada `localStorage`. Pakai sistem auth yang ada.
3. **Data sensitif.** Semua kode, data statis, dan env publik terkirim ke browser: tanpa secret, key privat, atau credential. Jangan taruh data sensitif di URL, log console, atau error yang tampil.
4. **API.** Pakai shared API client proyek, HTTPS, header auth sesuai mekanisme. Tangani timeout dan response tidak valid. Jangan percaya response tanpa pemeriksaan bentuk data.
5. **File.** Atribut `accept` dan cek ukuran di browser hanya usability; validasi sebenarnya di backend. Preview file user lewat object URL, bukan eksekusi konten.
6. **Tautan eksternal.** `target="_blank"` dengan `rel="noreferrer"`.
7. **Error.** Pesan user tanpa stack trace atau detail internal.
8. **Dependency.** Periksa risiko vulnerability; perbaiki jika jelas dan kompatibel; laporkan yang tersisa.
9. **Review.** Periksa bagian yang diubah dan terhubung. Jangan nyatakan aman dari pemeriksaan terbatas.
