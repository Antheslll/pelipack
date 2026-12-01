# Technology Stack — Backend

Teknologi familiar adalah referensi, bukan kewajiban. Stack aktual diisi di bagian 4.

## 1. Familiar

| Komponen       | Familiar                                                                        |
| -------------- | ------------------------------------------------------------------------------- |
| Backend        | Node.js, Express.js, JavaScript/TypeScript, feature-based, OOP, Zod, Sequelize  |
| Database       | MySQL (alternatif PostgreSQL), SQL, Sequelize, repository pattern               |
| Infrastructure | Linux/Ubuntu, Nginx, PM2, Docker, Git, GitHub Actions, Cloudflare, VPS/managed  |

## 2. Pemilihan

1. Brief menentukan → ikuti.
2. Proyek berjalan → pakai stack, versi, ORM, package manager, infrastruktur existing selama memenuhi kebutuhan.
3. Proyek baru → pilih dari kebutuhan (kompleksitas, skala, integrasi, keamanan, performa, deployment, biaya). Familiar jika memenuhi; jelaskan jika berbeda.
4. Jangan pilih karena familiar atau populer. Layer yang tidak dibutuhkan framework tidak dipaksakan.

## 3. Catatan per Komponen

- **Backend:** OOP jika sesuai. Existing: reuse middleware, error handler, response helper; jaga API contract.
- **Database:** pilih dari jenis data, relasi, transaksi, query, scaling. Non-relasional hanya jika kebutuhan menuntut. Data access ikut pola proyek, tanpa query di controller, parameterized, transaksi untuk konsistensi, perhatikan index, locking, race condition. Jangan tambah ORM jika ada yang memadai. Periksa schema, migration, model dulu. Operasi: `global-toolkit/rules/database-safety.md`.
- **Infrastructure:** environment terpisah (dev, staging, prod); secret lewat environment variable; daftar konfigurasi untuk user. Ikuti deployment yang ada; jangan paksakan VPS, Nginx, PM2, Docker. Periksa konfigurasi sebelum mengubah, jangan hapus tanpa paham fungsinya. Production atau risiko downtime dan kehilangan data: jelaskan dampak, minta arahan.
- **Dependency:** cek yang ada dan native dulu. Ikuti package manager dan lockfile. Jangan ganti library karena preferensi. Hindari package tidak jelas; tanpa update massal atau update vulnerability sembarangan.

## 4. Stack Aktual Proyek

| Komponen        | Teknologi dan versi | Sumber (Brief / existing / rekomendasi) | Catatan |
| --------------- | ------------------- | --------------------------------------- | ------- |
| Runtime, framework | Next.js 16.4.6 Route Handler, Node.js >= 20.9.0, JavaScript | existing | `runtime = "nodejs"` |
| Database, ORM   | tidak ada | - | |
| Validasi        | Zod 4.6.7 | existing | schema bersama dengan frontend |
| Email           | nodemailer 10.6.2, SMTP Gmail | issue.md | App Password |
| Gambar          | sharp 0.35.x | issue.md | encode ulang upload |
| Infrastructure  | belum ditentukan | - | lihat batasan di project-overview |
| Dependency inti | server-only | issue.md | mencegah impor modul server dari client |
