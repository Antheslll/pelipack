# Issue: Kirim Form Permintaan Penawaran ke Gmail via SMTP

**Status:** diimplementasikan sesuai rekomendasi D1–D9. Diuji dengan SMTP palsu; pengiriman ke Gmail asli belum diuji (lihat bagian 18).
**Branch rencana:** `feature/quotation-email`.
**Halaman:** `/contact#form`.
**Acuan:** toolkit backend (security-rules, database-safety, validation, error-handling) dan toolkit frontend (validation, security-rules, error-handling).

## 1. Latar Belakang

Form penawaran di `/contact` sudah memvalidasi input di browser, tetapi belum mengirim data ke mana pun. Kondisi saat ini:

- [submit-quotation-request.js](src/app/contact/_actions/submit-quotation-request.js) hanya mensimulasikan sukses di development, dan mengembalikan pesan "belum aktif" di production.
- Tim Pelipack belum menerima permintaan apa pun dari website.

## 2. Tujuan

Saat pengunjung mengirim form, data dan lampiran gambarnya sampai ke inbox Gmail Pelipack sebagai email yang rapi dan bisa langsung dibalas ke pengirim. Prosesnya melewati validasi dan pengamanan di server.

**Di luar scope:**

- Menyimpan data ke database atau dashboard admin.
- Email konfirmasi otomatis ke pengirim (lihat keputusan D8).
- Penyimpanan file permanen. File hanya dilampirkan ke email, lalu dibuang dari memori.
- CAPTCHA pihak ketiga.

## 3. Keputusan yang Perlu Disetujui

| No | Keputusan | Rekomendasi | Alternatif |
| --- | --- | --- | --- |
| D1 | Lokasi backend | Route Handler Next.js di repo ini (`src/app/api/...`). Satu deploy, kredensial SMTP tetap di server, tanpa CORS. | Server Express terpisah sesuai contoh toolkit. Lebih banyak infrastruktur untuk satu endpoint. |
| D2 | Alur frontend | Ikuti instruksi: `Component → Hook → Service`. Layer Action dihapus dari fitur ini, dan normalisasi error pindah ke service. | Pertahankan Action sesuai konvensi adapter saat ini. |
| D3 | Tipe file upload | **Gambar saja: JPG, PNG, WEBP.** | Gambar dan PDF, karena artwork sering berbentuk PDF. AI, PSD, dan ZIP tidak diizinkan lagi karena isinya tidak bisa diverifikasi dengan aman. |
| D4 | Batas ukuran | **5 MB per file, total 10 MB.** Maksimal 2 file, sesuai dua field yang ada. | Tetap 10 MB per file. Total bisa 20 MB, mendekati batas lampiran Gmail 25 MB. |
| D5 | Proses ulang gambar | **Ya.** Gambar di-encode ulang dengan `sharp` untuk membuang metadata (EXIF, termasuk lokasi GPS), menetralkan file "polyglot", dan membatasi dimensi. | Hanya cek signature file tanpa encode ulang. |
| D6 | Lokasi schema validasi | Satu schema bersama di `src/schemas/quotation.schema.js`, dipakai frontend dan backend. | Schema terpisah untuk frontend dan backend (risiko aturan tidak sinkron). |
| D7 | Akun Gmail pengirim | Akun khusus pengirim, misalnya `noreply.pelipack@gmail.com`, dengan penerima `pelipack1@gmail.com`. | Akun `pelipack1@gmail.com` mengirim ke dirinya sendiri (lebih sederhana). |
| D8 | Email konfirmasi ke pengirim | Tidak di fase ini. | Ya. Butuh template tambahan dan menambah risiko penyalahgunaan untuk spam. |
| D9 | Hosting | Belum ditentukan. Lihat risiko R1 dan R2. | VPS atau Node server (`next start`) paling sesuai rencana ini. |

Penghapusan file `_actions/submit-quotation-request.js` (D2) dan aturan upload lama (D3) butuh persetujuan Anda.

## 4. Arsitektur dan Alur

```text
Browser
  QuotationForm (component)
    → useQuotationForm (hook): validasi Zod, state, mapping error ke field
      → postQuotationRequest (service): susun FormData, panggil API, normalisasi response
        → apiClient (axios, satu instance, baseURL /api)
          ↓ POST /api/quotation-requests (multipart/form-data)
Server (Node runtime)
  route.js (route + controller)
    1. cek Origin
    2. rate limit per IP
    3. cek Content-Length
    4. parse FormData
    5. honeypot
    6. validasi schema (strict)
    → quotation.service
        → validasi file: signature, MIME, ukuran
        → proses ulang gambar (sharp)
        → susun email (template, escape HTML)
        → mailer (nodemailer, SMTP Gmail)
  ← response JSON dengan format seragam
```

Tidak ada database, jadi aturan `database-safety` tidak berlaku. Tidak ada migration atau seeder.

## 5. Struktur File

Penamaan mengikuti konvensi backend toolkit, disesuaikan ke Route Handler Next.js.

```text
src/app/api/quotation-requests/route.js       BARU   route + controller (HTTP adapter saja)
src/server/                                   BARU   kode khusus server, diberi `import "server-only"`
├── config/env.js                                    baca dan validasi env SMTP (Zod), gagal jelas jika kurang
├── libs/mailer.js                                   satu transporter nodemailer
├── libs/rate-limit.js                               limiter in-memory per IP
├── libs/file-signature.js                           deteksi tipe file dari magic bytes
├── shared/http-error.js                             class error: 400, 403, 413, 415, 422, 429, 500, 502, 503
├── shared/api-response.js                           helper response sukses dan error
└── features/quotation/
    ├── _services/quotation.service.js               aturan bisnis: validasi file, proses gambar, kirim email
    └── _templates/quotation-email.js                render subject, text, dan HTML (escaped)
src/schemas/quotation.schema.js               PINDAH dari src/app/contact/quotation.schema.js (D6)
src/services/api-client.js                    BARU   instance axios (baseURL /api, timeout 30 detik)
src/app/contact/_services/post-quotation-request-service.js   BARU
src/app/contact/_hooks/use-quotation-form.hook.js             UBAH: panggil service, mapping error
src/app/contact/_components/file-dropzone.component.jsx       UBAH: accept gambar saja
src/app/contact/_components/quotation-form.component.jsx      UBAH: field honeypot tersembunyi, pesan error
src/app/contact/_data/contact-page.data.js                    UBAH: teks bantuan upload dan pesan error
src/app/contact/_actions/submit-quotation-request.js          HAPUS (butuh persetujuan, D2)
.env.example                                  BARU
CLAUDE.md, dokumen adapter frontend + backend UBAH: backend masuk scope, alur, resource, stack
```

## 6. Kontrak API

**`POST /api/quotation-requests`**, dengan body `multipart/form-data`.

| Field | Tipe | Wajib | Aturan |
| --- | --- | --- | --- |
| `fullName` | teks | ya | 1–100 karakter |
| `companyName` | teks | ya | 1–150 karakter |
| `email` | teks | ya | email valid, maksimal 254 karakter |
| `whatsapp` | teks | ya | dinormalisasi ke `+628…`, 8–12 digit setelah `8` |
| `packagingType` | enum | ya | `soft-box`, `corrugated-box`, `hard-box`, atau `undecided` |
| `productName` | teks | tidak | maksimal 150 karakter |
| `length`, `width`, `height` | angka (cm) | tidak | lebih dari 0, maksimal 1000 |
| `material`, `finishing` | enum | tidak | hanya nilai dari daftar opsi di data halaman |
| `quantity` | angka bulat | ya | 1 sampai 10.000.000 |
| `targetDate` | `YYYY-MM-DD` | tidak | tidak lebih awal dari hari ini (WIB), toleransi 1 hari |
| `location` | teks | tidak | maksimal 150 karakter |
| `message` | teks | tidak | maksimal 2000 karakter |
| `artwork`, `reference` | file | tidak | lihat bagian 7.2 |
| `consent` | `"true"` | ya | harus bernilai `"true"` |
| `website` | teks | — | honeypot, harus kosong |

Field di luar daftar ini ditolak (schema strict). Field yang dikirim ganda juga ditolak.

**Response sukses (200):**

```json
{ "success": true, "message": "Permintaan penawaran berhasil dikirim.", "data": { "referenceId": "PLP-7K3QX2" } }
```

**Response error:**

```json
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Periksa kembali isian Anda.", "fields": { "email": "Masukkan alamat email yang valid." } } }
```

| Status | Kode | Kapan |
| --- | --- | --- |
| 400 | `BAD_REQUEST` | body bukan multipart atau gagal di-parse |
| 403 | `FORBIDDEN_ORIGIN` | Origin bukan domain website |
| 413 | `PAYLOAD_TOO_LARGE` | Content-Length atau total file melewati batas |
| 415 | `UNSUPPORTED_FILE` | signature, MIME, atau ekstensi file tidak sesuai |
| 422 | `VALIDATION_ERROR` | field tidak valid (`fields` terisi) |
| 429 | `RATE_LIMITED` | terlalu banyak request, disertai header `Retry-After` |
| 502 | `MAIL_SEND_FAILED` | SMTP menolak atau gagal mengirim |
| 503 | `MAIL_NOT_CONFIGURED` | env SMTP belum lengkap |
| 500 | `INTERNAL_ERROR` | error tak terduga |

`referenceId` dicantumkan di subject email, supaya permintaan bisa dilacak kalau pengirim menghubungi lewat WhatsApp.

## 7. Validasi

### 7.1 Tiga lapis

1. **Frontend** (usability): schema bersama dijalankan sebelum submit. Error tampil per field, fokus pindah ke field pertama yang salah, dan file dicek sebelum diunggah.
2. **Backend** (wajib): schema yang sama dijalankan ulang secara strict terhadap FormData. Nilai yang diteruskan adalah hasil parse, bukan input mentah.
3. **Aturan bisnis** (service):
   - opsi material dan finishing harus ada di daftar;
   - tanggal dibandingkan dengan zona waktu WIB;
   - total ukuran file dicek;
   - tipe file asli diverifikasi.

### 7.2 Upload gambar (diperketat)

| Aturan | Frontend | Backend |
| --- | --- | --- |
| Tipe | `accept="image/jpeg,image/png,image/webp"`, cek MIME dan ekstensi | **magic bytes** (JPEG `FF D8 FF`, PNG `89 50 4E 47`, WEBP `RIFF…WEBP`). Signature, MIME, dan ekstensi harus cocok; kalau tidak, 415. |
| Ukuran | maksimal 5 MB per file, total 10 MB | Content-Length dicek sebelum parse (lebih dari 11 MB langsung 413), lalu ukuran tiap file dan totalnya |
| Jumlah | 2 field, masing-masing 1 file | file di field lain atau file ganda ditolak |
| File kosong | ditolak | ukuran 0 ditolak |
| Dimensi | — | maksimal 8000×8000 piksel (cegah decompression bomb); sharp dengan `limitInputPixels` |
| Isi | — | encode ulang lewat sharp (D5): metadata EXIF dibuang, hasil disimpan sebagai format yang sama |
| Nama file | nama asli hanya untuk tampilan | nama asli **tidak dipakai**; lampiran dinamai `artwork-<referenceId>.<ext>` berdasarkan tipe yang terdeteksi |
| Penyimpanan | — | tidak ditulis ke disk, hanya di memori selama request, jadi path traversal tidak relevan |

Jika D3 memilih "gambar + PDF", PDF dicek dengan signature `%PDF-` dan tidak di-encode ulang, karena isinya tidak bisa dinetralkan.

## 8. Keamanan

| Ancaman | Penanganan |
| --- | --- |
| Kredensial bocor | SMTP hanya di env server, tanpa awalan `NEXT_PUBLIC_`. Modul server memakai `server-only`, sehingga build gagal kalau terimpor di client. |
| Spam atau penyalahgunaan endpoint | Rate limit 5 request per 10 menit per IP. Honeypot `website`: kalau terisi, request dibalas sukses palsu tanpa mengirim email. Origin wajib sama dengan `APP_ORIGIN`. |
| Header injection email | `replyTo` memakai email yang sudah divalidasi, dan subject dibersihkan dari baris baru dengan panjang dibatasi. Header dibentuk nodemailer, bukan dirangkai manual. |
| HTML atau script injection di email | Semua nilai di-escape di template HTML. Versi teks juga disertakan. |
| File berbahaya | Signature dicek, gambar di-encode ulang, batas piksel diterapkan, dan file tidak pernah disimpan ke disk. |
| Request raksasa | Content-Length dicek sebelum parse, lalu ukuran diverifikasi lagi setelah parse. |
| Kebocoran detail internal | Pesan ke user generik. Stack trace dan error SMTP hanya masuk log server. |
| Data pribadi di log | Log hanya berisi `referenceId`, kode error, dan ukuran file. Nama, email, nomor, dan isi pesan tidak dicatat. |
| SMTP menggantung | Timeout koneksi 10 detik, greeting 10 detik, dan socket 20 detik. Tidak ada retry otomatis, supaya email tidak terkirim dobel. |
| Klik ganda | Tombol dinonaktifkan selama submit, dan hook menolak submit kedua. |

## 9. Penanganan Error di Frontend

Service menormalisasi semua kegagalan ke bentuk `{ isOk, code, message, fields }`. Hook lalu menampilkannya:

| Kondisi | Tampilan |
| --- | --- |
| 422 dengan `fields` | error per field (sama seperti validasi lokal), lalu fokus ke field pertama |
| 413 / 415 | error di field upload yang bermasalah, atau pesan umum ukuran dan format |
| 429 | "Terlalu banyak percobaan. Coba lagi dalam beberapa menit." |
| 502 / 503 / 500 | "Permintaan belum terkirim. Silakan coba lagi atau hubungi kami via WhatsApp." |
| Jaringan atau timeout | "Koneksi terputus. Periksa internet Anda lalu coba lagi." |
| Sukses | isian dikosongkan dan panel "Terima kasih" tampil (sudah ada) |

Saat gagal, isian **tidak** dikosongkan. Simulasi sukses khusus development dihapus.

## 10. Isi Email

- **Dari:** `"Website Pelipack" <SMTP_USER>`. Gmail mewajibkan alamat pengirim sama dengan akun SMTP.
- **Kepada:** `QUOTATION_RECIPIENT_EMAIL`.
- **Reply-To:** email pengirim form, sehingga tombol Balas langsung ke pelanggan.
- **Subject:** `[Penawaran PLP-7K3QX2] PT Contoh — Soft Box`.
- **Isi:** tabel rapi yang dikelompokkan seperti form, yaitu Kontak, Produk, Produksi, dan Detail. Nomor WhatsApp ditampilkan sebagai link `wa.me`. Versi teks polos juga disertakan.
- **Lampiran:** 0–2 gambar hasil encode ulang.

## 11. `.env.example`

```dotenv
# ===== SMTP (Gmail) — form permintaan penawaran =====
# Salin ke .env.local lalu isi nilai asli. Jangan commit .env.local.
# Gmail: aktifkan Verifikasi 2 Langkah, lalu buat App Password di
# https://myaccount.google.com/apppasswords (bukan password login biasa).
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
# true untuk port 465 (SSL), false untuk port 587 (STARTTLS)
SMTP_SECURE=true
SMTP_USER=alamat-pengirim@gmail.com
SMTP_PASS=xxxx-xxxx-xxxx-xxxx

# Nama pengirim yang tampil di inbox
MAIL_FROM_NAME=Website Pelipack
# Inbox penerima permintaan penawaran
QUOTATION_RECIPIENT_EMAIL=pelipack1@gmail.com

# Origin website yang boleh mengirim form (tanpa garis miring di akhir)
APP_ORIGIN=http://localhost:3000
```

`.gitignore` sudah mengabaikan `.env*` dan mengecualikan `.env.example`. Semua variabel di atas khusus server, tanpa `NEXT_PUBLIC_`.

## 12. Dependency

| Paket | Alasan | Catatan |
| --- | --- | --- |
| `nodemailer` (10.x) | klien SMTP standar Node.js | baru |
| `sharp` | encode ulang dan cek dimensi gambar (D5) | sudah terpasang sebagai dependency Next.js (0.35.5). Ditambahkan eksplisit ke `package.json` agar tidak bergantung pada dependency tidak langsung. |
| `server-only` | mencegah modul server terimpor di client | baru, sangat kecil |
| `zod`, `axios` | validasi dan API client | sudah ada |

Setelah instalasi, `npm audit` akan dijalankan dan hasilnya dilaporkan.

## 13. Langkah Implementasi (per Workstream)

Setiap workstream diakhiri dengan lint, build, dan laporan sebelum lanjut.

1. **WS0: Persiapan.** Perubahan di `feature/contact-map-embed` di-commit atau di-merge dulu, atas instruksi Anda. Lalu buat branch `feature/quotation-email`.
2. **WS1: Fondasi backend.** Dependency, `.env.example`, `config/env.js`, `http-error`, `api-response`, mailer, serta pembaruan CLAUDE.md dan dokumen adapter backend.
3. **WS2: Endpoint.** Schema bersama, file signature, rate limit, cek origin, service, template email, dan `route.js`. Diverifikasi dengan request manual (curl) memakai SMTP uji (lihat bagian 14).
4. **WS3: Frontend.** `api-client`, service, hook, aturan upload baru di dropzone dan schema, mapping error, honeypot, dan penghapusan action (jika disetujui).
5. **WS4: Integrasi dan pengujian.** Skenario di bagian 14 dijalankan end-to-end, lalu dokumen `application-flow` diperbarui.

## 14. Rencana Pengujian

Proyek belum punya framework test, jadi pengujian dilakukan manual dengan skrip request dan browser. Menambah framework test (misalnya Vitest) bisa diputuskan terpisah.

**SMTP uji:** selama pengembangan dipakai akun [Ethereal](https://ethereal.email) (SMTP palsu). Email tertangkap di sana dan tidak sampai ke inbox asli. Anda mengisi kredensial Ethereal di `.env.local`, karena saya tidak membaca file `.env`. Pengiriman ke Gmail asli dilakukan di akhir, setelah Anda setuju.

| Kelompok | Skenario |
| --- | --- |
| Normal | semua field terisi + 2 gambar; hanya field wajib; email masuk, Reply-To benar, lampiran bisa dibuka, EXIF hilang |
| Input tidak valid | field wajib kosong; email salah; nomor WA salah; jumlah `5,5`; tanggal lewat; opsi material palsu; field tak dikenal; consent tidak dicentang |
| File | PNG berganti nama jadi `.jpg`; file `.exe` berganti nama jadi `.png`; file 0 byte; 6 MB; total 11 MB; gambar 10000×10000 piksel; file di field tak dikenal |
| Keamanan | Origin asing (403); request ke-6 dalam 10 menit (429 + `Retry-After`); honeypot terisi (sukses palsu, tanpa email); `<script>` di pesan tampil sebagai teks; baris baru di nama perusahaan tidak merusak subject |
| Kegagalan | env SMTP kosong (503); password salah (502); SMTP lambat (timeout, 502); server mati di tengah request (pesan jaringan di frontend) |
| UI | tombol nonaktif saat mengirim; isian tetap ada saat gagal; panel sukses saat berhasil; error dari server tampil di field yang benar; tidak ada data sensitif di console |

## 15. Tindakan Manual oleh Anda

1. Pilih atau buat akun Gmail pengirim (D7), aktifkan Verifikasi 2 Langkah, lalu buat **App Password**.
2. Salin `.env.example` ke `.env.local` dan isi nilainya. Untuk tahap pengujian, isi dengan kredensial Ethereal dulu.
3. Di server hosting, isi variabel yang sama dengan `APP_ORIGIN` diarahkan ke domain asli.
4. Konfirmasi keputusan D1–D9.

## 16. Risiko dan Batasan

- **R1: Batas body di serverless.** Kalau di-deploy ke platform serverless seperti Vercel, body request dibatasi sekitar 4,5 MB, sehingga upload 2 × 5 MB gagal. Solusinya: hosting Node server, batas ukuran diturunkan, atau upload langsung ke storage (di luar scope).
- **R2: Rate limit in-memory** tidak berbagi state antar-instance dan reset saat restart. Cukup untuk satu server. Untuk multi-instance butuh Redis atau sejenisnya.
- **R3: Batas Gmail.** Kuota kirim sekitar 500 email per hari dan lampiran maksimal 25 MB. Email dari server bisa masuk folder spam pada awalnya; tandai "Bukan spam" sekali.
- **R4: Tidak ada arsip selain email.** Kalau email gagal terkirim, data tidak tersimpan di mana pun. Pengguna diberi tahu untuk mencoba lagi atau beralih ke WhatsApp.
- **R5: Data pribadi.** Form mengumpulkan nama, email, dan nomor WhatsApp. Halaman kebijakan privasi direkomendasikan (sudah dicatat sebelumnya).

## 17. Kriteria Selesai

- [ ] (menunggu kredensial) Form valid mengirim email ke Gmail tujuan, lengkap dengan lampiran gambar yang sudah dibersihkan dan Reply-To ke pengirim.
- [x] Semua skenario di bagian 14 sudah dijalankan; hasil dan yang belum teruji dilaporkan.
- [x] Tidak ada kredensial di kode, response, log, maupun bundle client.
- [x] Lint dan build lolos; `npm audit` dilaporkan.
- [x] `.env.example`, CLAUDE.md, dan dokumen adapter frontend serta backend diperbarui.

## 18. Hasil Implementasi

**Penyimpangan dari rencana:**

- Selain limit per IP, ada **batas global 40 request per 10 menit**, karena header IP bisa dipalsukan jika server tidak berada di belakang reverse proxy. IP diambil dari entri terakhir `x-forwarded-for`.
- Ukuran body dibatasi saat **dibaca** (byte nyata), tidak hanya dari `Content-Length`.
- Timeout client **60 detik**, bukan 30, agar user tidak mengirim ulang saat email masih diproses.
- Opsi form dipindahkan ke `src/data/quotation-options.data.js` karena dipakai juga oleh server.
- Port 587 mewajibkan STARTTLS (kecuali SMTP uji di localhost).
- WS0: belum ada commit. Branch `feature/quotation-email` membawa perubahan peta dan panel kontak yang belum di-commit.
- WS1–WS4 dikerjakan berurutan dalam satu sesi.

**Verifikasi:**

- API, 66 pemeriksaan lulus pada build final: normal 15, input tidak valid 18, file 16, keamanan 11, kegagalan SMTP/env 6.
- Browser (Chrome, 1440 px): validasi lokal, penolakan server di field file, sukses, SMTP gagal, 429, offline, tombol nonaktif saat mengirim, klik ganda.
- Bundle client tidak memuat variabel SMTP maupun nodemailer. `npm audit`: 0 kerentanan.
- Bug yang ditemukan saat uji lalu diperbaiki: regex pembersih header kehilangan backslash (menghapus huruf tertentu dari subject), dan klik ganda cepat mengirim 3 email.

**Belum diuji:** Gmail asli, port 587/465 ke server nyata, deployment di hosting, browser selain Chrome, serta tampilan form di HP setelah perubahan ini.
