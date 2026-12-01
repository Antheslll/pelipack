# Project Overview

Sumber: kondisi aktual repository dan `issue.md`. Project Brief tidak ada.

- **Identitas:** pelipack, website company profile dengan form permintaan penawaran.
- **Fitur:** kirim permintaan penawaran ke Gmail via SMTP. Status: diimplementasikan, diuji dengan SMTP palsu; pengiriman ke Gmail asli belum diuji.
- **Komponen sistem:** Route Handler Next.js (satu aplikasi dengan frontend), SMTP Gmail. Tanpa database, auth, worker, atau penyimpanan file.
- **Batasan:** berjalan optimal di satu instance Node (`next start`). Rate limit in-memory. Platform serverless dengan batas body ±4,5 MB tidak cukup untuk dua file 5 MB. Hosting belum ditentukan.
