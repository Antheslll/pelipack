# Coding Conventions — Backend

Standar struktur, naming, layer, dan pola. Contoh berbasis Express; adaptasikan ke framework proyek. Kode yang menyimpang adalah legacy: laporkan, jangan ditiru, rapikan atas persetujuan user.

## 1. Prinsip

- **Satu layer satu tanggung jawab.** Jangan campur business logic dengan HTTP, data access dengan HTTP, validasi dengan business processing.
- **Local before global.** Resource milik feature. Global hanya jika dipakai ≥2 feature dan tanggung jawabnya umum.
- **Private boundary.** Folder `_` milik feature: relative import saja. Feature tidak mengimpor feature lain.
- Tanpa circular import. Route pakai middleware bernama domain; middleware generic tidak dipanggil langsung di route.

## 2. Struktur

```text
src/
├── app/          bootstrap
├── config/       env, db, logger
├── middlewares/  global
├── libs/         pure helpers
├── shared/       base error, response
├── features/
└── index.ts      entry point

features/<domain>/
├── _routes/
├── _middlewares/
├── _controllers/
├── _services/
├── _repositories/
├── _models/
├── _schemas/
├── _types/
└── index.ts
```

Alur: `Route → Middleware → Controller → Service → Repository → Model → DB`. Bootstrap: global middleware → static → feature routes → global error handler (terakhir).

## 3. Naming

File `kebab-case`, bahasa Inggris. `camelCase` untuk variable dan function; boolean `is/has/can`. Class `PascalCase`; model singular (`User`, `AuthService`, `UserRepository`).

| Layer      | Pola                  | Contoh                           |
| ---------- | --------------------- | -------------------------------- |
| Route      | `<domain>.routes`     | `auth.routes.ts`                 |
| Middleware | `<name>.middleware`   | `login-validation.middleware.ts` |
| Controller | `<domain>.controller` | `auth.controller.ts`             |
| Service    | `<domain>.service`    | `auth.service.ts`                |
| Repository | `<domain>.repository` | `auth.repository.ts`             |
| Model      | `<domain>.model`      | `user.model.ts`                  |
| Schema     | `<domain>.schema`     | `login.schema.ts`                |
| Types      | `<domain>.types`      | `auth.types.ts`                  |

## 4. Tanggung Jawab Layer

- **Route:** mapping endpoint ke middleware dan controller.
- **Middleware:** auth, permission, validasi request.
- **Controller:** HTTP adapter: ambil payload, panggil service, kirim response, `next(error)`. Tanpa business rule dan query.
- **Service:** business rule, use case, urutan operasi, panggil repository.
- **Repository:** query lewat ORM.
- **Model:** entitas ORM; logic melekat entitas (`checkPassword`) ikut pola model.
- **Function:** satu tanggung jawab, parameter jelas (object jika banyak), tanpa side effect tak perlu.

## 5. Pola

- **Zod:** schema per feature. Middleware `zodValidate(schema, source)` sebelum controller, `ZodError → BadRequestError`, request diganti hasil parse.
- **Error class:** pakai yang ada; jangan buat baru jika sudah ada. 400 BadRequest · 401 Unauthorized · 403 Forbidden · 404 NotFound · 405 MethodNotAllowed · 409 Conflict · 422 UnprocessableEntity · 429 TooManyRequests · 500 InternalServer · 502 BadGateway · 503 ServiceUnavailable · 504 GatewayTimeout. Detail teknis terpisah dari pesan user.
- **Response:** pakai response helper proyek; struktur sukses dan error konsisten.
- **Kontrak API:** endpoint, method, payload, response, error, auth. Jangan ubah sepihak; cek dampak ke consumer.
- **Upload:** validasi file sebelum simpan; storage dan akses sesuai security rules.

## 6. Sebelum Menerapkan Pola

Periksa implementasi serupa → tentukan layer → ikuti pola → jaga boundary feature. Jangan buat pola baru jika yang lama sesuai. Pola dokumen ≠ kode: cek apakah disengaja, tanyakan jika penting.
