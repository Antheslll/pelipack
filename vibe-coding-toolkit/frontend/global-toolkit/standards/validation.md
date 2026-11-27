# Validation — Frontend

Validasi frontend adalah usability, bukan keamanan. Backend tetap wajib memvalidasi.

- Validasi form sebelum submit: field wajib, tipe, format, panjang, rentang, sesuai kontrak API.
- Pakai schema yang ada (Zod jika dipakai proyek); jangan duplikasi aturan. Selaraskan dengan aturan backend.
- `safeParse` untuk hasil sebagai kondisi normal; kirim `validation.data`, bukan input mentah.
- Pesan per field yang dipahami user. Cegah submit saat tidak valid atau sedang proses.
- Data dari API dan URL parameter tidak dipercaya begitu saja: periksa bentuknya sebelum dipakai.
- File: cek tipe dan ukuran untuk feedback cepat; backend tetap memvalidasi.

**Verifikasi:** valid terkirim, tidak valid tertahan dengan pesan jelas, nilai batas, field kosong, error validasi dari backend tampil.
