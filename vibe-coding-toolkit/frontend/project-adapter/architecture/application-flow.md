# Application Flow — Frontend

**Status:** ada satu form (permintaan penawaran) dengan satu API internal. Belum ada auth atau state lintas halaman.

Alur standar: `Page → Component → Hook → Service → API client → Backend`.

## Permintaan Penawaran (`/contact#form`)

`QuotationForm → useQuotationForm → postQuotationRequest → apiClient → POST /api/quotation-requests`

- **Validasi:** `createQuotationSchema` (`src/schemas/quotation.schema.js`, dipakai juga oleh server). Error per field, fokus ke field tidak valid pertama.
- **Upload:** JPG, PNG, WEBP; maksimal 5 MB per file. Dikirim sebagai `FormData` bersama honeypot `website`.
- **Service:** menormalisasi hasil menjadi `{ isOk, code, fields }`; kegagalan tanpa response menjadi `NETWORK_ERROR`.
- **Hook:** pesan per kode ada di `quotationFormContent.errorMessages`. Saat gagal isian dipertahankan; saat sukses form dikosongkan. Submit ganda dicegah dengan ref.
- **Persetujuan data:** checkbox tidak tercentang secara default.
- Kontrak API: lihat `vibe-coding-toolkit/backend/project-adapter/architecture/application-flow.md`.

Panduan untuk alur berikutnya:

- **Per alur penting:** sumber data, validasi, pemanggilan API, normalisasi response, state yang diperbarui, tampilan sukses dan gagal.
- **Kontrak API:** endpoint, method, payload, response, error, auth. Rujuk dokumentasi backend jika ada.
- **Auth:** cara token disimpan dan dikirim, halaman terlindung, redirect saat tidak login.

Sebelum mengubah alur: telusuri kodenya, periksa komponen pemakai data atau action dan dampaknya ke halaman lain.
