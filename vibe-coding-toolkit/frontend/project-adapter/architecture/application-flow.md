# Application Flow — Frontend

**Status:** ada satu form (permintaan penawaran). Belum ada API, auth, atau state lintas halaman. Sumber data, kontrak API, dan mekanisme auth: belum ditentukan.

Alur standar saat sudah dibutuhkan: `Page → Component → Hook → Action → Service → API client → Backend`.

## Permintaan Penawaran (`/contact#form`)

`QuotationForm → useQuotationForm → submitQuotationRequest → (service belum ada)`

- **Validasi:** `quotationSchema.safeParse` saat submit. Error tampil per field dan fokus pindah ke field tidak valid pertama. Nomor WhatsApp dinormalisasi ke `+62…`, jumlah menjadi angka, koma desimal menjadi titik. Batas panjang, tipe, dan ukuran file adalah asumsi frontend dan harus diselaraskan dengan backend.
- **Pengiriman:** belum tersambung; data tidak dikirim ke mana pun.
  - Development: action mengembalikan sukses untuk menampilkan state sukses sesuai desain.
  - Production: action mengembalikan gagal dengan pesan bahwa data belum terkirim; isian tidak dihapus.
- **Saat backend siap:** buat `_services/post-quotation-request-service.js` (`FormData` karena ada file), panggil dari action, hapus simulasi.
- **Persetujuan data:** checkbox tidak tercentang secara default.

Panduan untuk alur berikutnya:

- **Per alur penting:** sumber data, validasi, pemanggilan API, normalisasi response, state yang diperbarui, tampilan sukses dan gagal.
- **Kontrak API:** endpoint, method, payload, response, error, auth. Rujuk dokumentasi backend jika ada.
- **Auth:** cara token disimpan dan dikirim, halaman terlindung, redirect saat tidak login.

Sebelum mengubah alur: telusuri kodenya, periksa komponen pemakai data atau action dan dampaknya ke halaman lain.
