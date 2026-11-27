# Code Quality

- **Sederhana.** Solusi paling sederhana yang memenuhi kebutuhan. Tanpa overengineering, optimasi prematur, abstraksi, layer, pattern, atau dependency tanpa manfaat nyata. Jangan terlalu ringkas sampai sulit dibaca.
- **Satu tanggung jawab.** Setiap module, function, class, component punya satu tanggung jawab. Pisahkan presentation, business logic, data access, infrastructure sesuai arsitektur proyek. Dependency antar-module jelas, coupling rendah.
- **Pakai ulang.** Manfaatkan yang ada. Ekstrak reusable hanya jika benar-benar mengurangi duplikasi, bukan karena kode terlihat mirip.
- **Terbaca dan konsisten.** Nama deskriptif sesuai konvensi proyek. Hindari kondisi kompleks dan nested dalam. Komentar untuk keputusan dan perilaku tidak jelas, bukan mengulang kode. Ikuti gaya, formatting, dan error handling proyek.
- **Performa dan keamanan.** Hindari komputasi, query, request yang tidak perlu. Perhatikan memory, network, rendering. Optimasi dari kebutuhan nyata. Validasi input eksternal; jangan ekspos data sensitif.
- **Andal dan terawat.** Tangani kegagalan yang diharapkan dan edge case. Tanpa silent failure dan side effect tak sengaja. Kode mudah diubah dan ditelusuri. Hapus kode usang hanya dengan izin. Perbarui dokumen yang terdampak.
- **Praktis.** Keputusan dari kondisi nyata proyek. Ikuti pola yang ada selama sesuai. Jangan paksakan teori, tren, atau preferensi. Ketepatan lebih penting daripada terlihat canggih.

**Review sebelum selesai:** keterbacaan, konsistensi, pemisahan tanggung jawab, reuse, duplikasi, performa, keamanan, kompatibilitas module terkait, hasil verifikasi.
