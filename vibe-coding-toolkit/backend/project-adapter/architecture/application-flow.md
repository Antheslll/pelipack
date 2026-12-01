# Application Flow

## `POST /api/quotation-requests` (multipart/form-data)

Urutan: env → `Origin` = `APP_ORIGIN` → rate limit (5 per IP dan 40 total per 10 menit) → baca body maksimal 11 MB → parse FormData (tolak field ganda) → honeypot `website` → schema strict → service: cek magic bytes = MIME, dimensi ≤ 8000 px, encode ulang (sharp, metadata terbuang), ganti nama lampiran → render email (HTML di-escape, header dibersihkan) → SMTP.

- **Payload:** field di `src/schemas/quotation.schema.js`, ditambah `consent="true"` dan `website=""`.
- **Sukses 200:** `{ success: true, message, data: { referenceId } }`.
- **Error:** `{ success: false, error: { code, message, fields? } }`.

| Status | Kode |
| --- | --- |
| 400 | `BAD_REQUEST` |
| 403 | `FORBIDDEN_ORIGIN` |
| 413 | `PAYLOAD_TOO_LARGE` |
| 415 | `UNSUPPORTED_FILE` |
| 422 | `VALIDATION_ERROR` |
| 429 | `RATE_LIMITED` (header `Retry-After`) |
| 500 | `INTERNAL_ERROR` |
| 502 | `MAIL_SEND_FAILED` |
| 503 | `MAIL_NOT_CONFIGURED` |

- **SMTP:** timeout koneksi 10 dtk, greeting 10 dtk, socket 20 dtk; tanpa retry otomatis. STARTTLS wajib untuk koneksi non-SSL ke host selain localhost.
- **Data:** tidak disimpan. File hanya di memori selama request. Jika pengiriman gagal, data hilang dan user diminta mencoba lagi.
- **Log:** `referenceId`, kode error, ukuran lampiran, dan nama env yang kurang. Tanpa data pribadi atau kredensial.
