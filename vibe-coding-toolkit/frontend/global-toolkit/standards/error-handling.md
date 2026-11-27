# Error Handling — Frontend

- Tangani error di layer yang punya konteks: service mengembalikan atau melempar error mentah, action menormalisasi, hook atau component menampilkan. Tanpa catch kosong atau duplikasi handling.
- Tampilkan pesan yang dipahami user dan feedback saat gagal. Tanpa stack trace, path internal, atau detail teknis.
- Kelola state loading, success, failure, dan aborted. Cegah submit ganda.
- Pertahankan feedback validasi per field dari backend jika tersedia.
- Bedakan jenis kegagalan: input, tidak login, tidak berhak, tidak ditemukan, konflik, jaringan atau timeout, server. Pakai status code dan format error dari API.
- Gunakan error boundary atau halaman error framework untuk error render tak terduga.
- Log console tanpa token atau data sensitif.

**Verifikasi:** setiap jenis kegagalan menampilkan pesan yang tepat, UI tidak macet di loading, tidak ada data sensitif di pesan atau console.
