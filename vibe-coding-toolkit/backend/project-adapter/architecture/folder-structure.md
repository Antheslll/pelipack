# Folder Structure

```text
src/app/api/quotation-requests/route.js   route + controller
src/server/                               khusus server (`import "server-only"`)
├── config/env.js                         baca dan validasi env SMTP
├── libs/                                 mailer.js, rate-limit.js, file-signature.js
├── shared/                               http-error.js, api-response.js
└── features/quotation/
    ├── _services/quotation.service.js
    └── _templates/quotation-email.js
src/schemas/quotation.schema.js           schema bersama dengan frontend
src/data/quotation-options.data.js        opsi form, dipakai validasi dan email
.env.example                              daftar variabel server
```

- **Penyesuaian dari konvensi:** Express diganti Route Handler. Route dan controller digabung di `route.js`; tidak ada repository dan model karena tidak ada database.
- **File baru:** ikuti lokasi di atas. Tanpa folder kosong.
