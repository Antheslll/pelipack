# Issue: Panel "Butuh Konsultasi Langsung?" Dua Kolom di Tablet

**Status:** draft untuk review, belum ada implementasi.
**Halaman:** `/contact`, panel konsultasi WhatsApp di bawah form penawaran.
**Berlaku untuk:** tablet saja (768–1023px), lihat K1. HP (<768px) dan laptop/desktop (≥1024px) **tidak berubah**.
**Branch rencana:** `feature/contact-consultation-tablet`.

> Isi `issue.md` sebelumnya (Portofolio HP, sudah dieksekusi) belum pernah di-commit. Isinya diganti dengan issue ini.

## 1. Permintaan

Dari catatan review (tangkapan layar tablet): bagian atas panel dijadikan dua kolom kiri–kanan.

- **Kanan:** bagian bertanda "2", yaitu kotak **"Pesan Pembuka Otomatis"** beserta gelembung pesannya.
- **Kiri:** semua bagian teks lainnya, berurutan:
  1. logo, eyebrow "Konsultasi Langsung", judul "Butuh Konsultasi Langsung?", dan dua paragraf;
  2. tombol "Konsultasi Gratis via WhatsApp";
  3. nomor telepon dan catatan di bawahnya.

```
┌──────────────────────────────┬──────────────────────────────┐
│ logo                         │                              │
│ KONSULTASI LANGSUNG          │  ┌────────────────────────┐  │
│ Butuh Konsultasi Langsung?   │  │ PESAN PEMBUKA OTOMATIS │  │
│ paragraf 1, paragraf 2       │  │ "Halo Pelipack, ..."   │  │
│ [ Konsultasi Gratis via WA ] │  └────────────────────────┘  │
│ nomor telepon                │                              │
│ catatan                      │                              │
├──────────────────────────────┴──────────────────────────────┤
│                  gambar kemasan (tetap)                     │
└─────────────────────────────────────────────────────────────┘
```

## 2. Kondisi Saat Ini

| Bagian | Perilaku di tablet sekarang | Lokasi |
| --- | --- | --- |
| Tata letak halaman | Di bawah 1024px, form dan panel bertumpuk, jadi panel selebar container (±720px di 768px). | [page.js](src/app/contact/page.js) |
| Isi panel | Satu kolom: logo → eyebrow → judul → paragraf → kotak pesan → tombol WhatsApp → telepon → catatan. | [consultation-panel.component.jsx](src/app/contact/_components/consultation-panel.component.jsx) |
| Gambar kemasan | Di bawah teks, selebar panel, dengan mask agar menyatu dengan latar. | sama |

## 3. Rencana Perubahan (tablet saja)

Semua kelas memakai varian `md:max-lg:`, sehingga HP dan desktop tidak tersentuh. Urutan elemen di HTML tidak diubah, jadi urutan baca pembaca layar tetap sama.

| No | Perubahan | Cara |
| --- | --- | --- |
| P1 | Pembungkus teks panel jadi grid dua kolom | `md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-8`. |
| P2 | Kotak "Pesan Pembuka Otomatis" di kolom kanan | `md:max-lg:col-start-2 md:max-lg:row-start-1 md:max-lg:row-span-full` (jumlah baris eksplisit), `md:max-lg:self-center`, dan `md:max-lg:mt-0`. |
| P3 | Elemen lain tetap berurutan di kolom kiri | Diberi `md:max-lg:col-start-1`. Jarak antarelemen (`mt-*`) dipertahankan. |
| P4 | Gambar kemasan tidak berubah | Tetap di bawah, selebar panel. |

## 4. Keputusan yang Perlu Dikonfirmasi

| No | Pertanyaan | Rekomendasi |
| --- | --- | --- |
| K1 | Berlaku di layar mana? | **Tablet saja (768–1023px).** Di HP lebar konten ±340px, terlalu sempit untuk dua kolom. Di desktop panel hanya ±450px di samping form. |
| K2 | Yang pindah ke kanan hanya kotak pesan? | **Ya**, sesuai tanda "2". Tombol WhatsApp, telepon, dan catatan tetap di kiri. Alternatif: tombol WhatsApp ikut ke kanan di bawah kotak pesan, sehingga kedua kolom lebih seimbang tingginya. |
| K3 | Posisi vertikal kotak pesan di kolom kanan | **Di tengah** tinggi kolom kiri (`self-center`). Alternatif: rata atas, sejajar dengan logo, atau sejajar dengan judul. |

## 5. Verifikasi

1. Lint dan build.
   - Catatan: build saat ini gagal di `/faq` karena `src/app/faq/_components/contact-card.component.jsx` (file baru, `contactCards.titleLines` belum ada). Itu di luar issue ini. Kalau belum diperbaiki saat eksekusi, verifikasi dilakukan lewat dev server.
2. **HP dan desktop tidak berubah:** ukur posisi dan ukuran panel serta isinya sebelum dan sesudah perubahan di 390, 1024, dan 1440px. Hasilnya harus sama persis.
3. **Tablet (768, 834, 1023px):**
   - kotak pesan di kolom kanan, sisanya di kolom kiri dengan urutan tetap;
   - judul "Butuh Konsultasi Langsung?" dan tombol WhatsApp tidak terpotong atau meluber, terutama di 768px (kolom kiri ±300px);
   - tanpa overflow horizontal dan tanpa error console.
4. Tangkapan layar tablet untuk dicek visual.

**Tidak bisa diuji:** tablet asli dan Safari. Pengujian dilakukan di emulasi Chrome.

## 6. File yang Akan Diubah

- `src/app/contact/_components/consultation-panel.component.jsx` (P1–P4)

Tidak ada perubahan data, dependency, maupun komponen lain.
