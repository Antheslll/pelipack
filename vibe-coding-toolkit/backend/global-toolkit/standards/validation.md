# Validation

Setiap input eksternal tidak tepercaya sampai divalidasi di boundary yang tepat.

- **Sumber:** form, API request, URL dan query parameter, file, API pihak ketiga, webhook, impor, environment dan konfigurasi.
- **Periksa:** field wajib dan opsional, tipe, format, nilai yang diizinkan, panjang dan ukuran, rentang, struktur, batasan bisnis, field tak terduga jika strict.
- **Frontend** = usability. **Backend** wajib memvalidasi sendiri body, parameter, query, dan input lain, lalu meneruskan data tervalidasi dan ternormalisasi.
- **Business logic:** data valid secara struktur bisa melanggar aturan bisnis (saldo, transisi status, duplikat, batas transaksi, kepemilikan). Periksa di layer bisnis dengan data saat ini dan operasi bersamaan.
- **File:** tipe, konten dan MIME aktual, ukuran, normalisasi nama, lokasi aman, hak akses, path traversal, konten berbahaya, malware scan jika perlu. Jangan percaya ekstensi.
- **Keamanan:** validasi sebelum memproses, menyimpan, meneruskan. Parameterized query atau ORM. Tolak field tak terduga yang bisa mengubah data terlindung. Authorization diperiksa terpisah; validasi lolos bukan bukti berhak.
- **Error:** struktur konsisten, field yang salah teridentifikasi, pesan dipahami, tanpa detail schema atau nilai sensitif.
- **Yang ada dulu:** periksa schema, validator, middleware, utility proyek sebelum membuat baru. Jangan duplikasi aturan. Ketatnya sesuai risiko.

**Verifikasi:** valid diterima, tidak valid ditolak, field hilang dan tak terduga ditangani, nilai batas, batasan bisnis ditegakkan, tidak bisa dilewati, error sesuai format.
