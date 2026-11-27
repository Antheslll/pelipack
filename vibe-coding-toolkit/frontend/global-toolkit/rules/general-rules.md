# General Rules

## 1. Pahami Dulu

- Pahami tujuan dan scope task. Periksa file terkait, tanggung jawabnya, dependency, dan integrasinya sebelum mengubah.
- Periksa implementasi yang ada sebelum membuat baru.
- Source code = kondisi aktual. Dokumentasi = tujuan dan aturan. Jika berbeda: pakai source code sebagai dasar, jangan ubah kode demi dokumen usang, tanyakan jika memengaruhi keputusan penting.
- Jangan berasumsi tentang hal penting yang belum diketahui. Pecah pekerjaan besar.

## 2. Komunikasi

- Investigasi sendiri dulu jika jawabannya ada di kode atau dokumen.
- Tanyakan jika instruksi tidak jelas dan keputusannya memengaruhi implementasi.
- Sampaikan kendala, risiko, dan kebutuhan konfigurasi manual secara langsung. Singkat, tanpa teori.

## 3. Proyek di Atas Preferensi

- Ikuti teknologi, arsitektur, dan konvensi proyek. Jangan memaksakan pola dari proyek lain.
- Konvensi Project Adapter adalah standar struktur dan naming. Kode yang menyimpang darinya adalah legacy: laporkan, jangan ditiru. "Pertahankan yang ada" berlaku untuk perilaku yang berjalan, bukan tata letak ad-hoc.
- Jika repo berbeda dari konvensi dan keputusannya berdampak: tanyakan sebelum menetapkan.

## 4. Perubahan

- Boleh membuat, mengubah, menambah, dan menghapus kode yang dibutuhkan task. Penghapusan file, function, component, dependency, atau implementasi yang ada butuh persetujuan user.
- Refactor hanya jika beralasan dan terkait task. Jangan refactor bagian lain. Jangan ganti implementasi yang berfungsi hanya karena ada alternatif.
- Jangan duplikasi implementasi yang ada. Implementasi baru hanya jika yang ada tidak sesuai atau tidak cukup, dan tetap ikut pola proyek.
- Perubahan lintas bagian, kontrak API, data, atau alur: periksa yang terhubung, perbarui semuanya, jelaskan dampaknya. Jangan parsial.
- Kode yang terlihat tidak terpakai atau duplikat: laporkan, jangan hapus. Jangan simpulkan dari nama.

## 5. Dependency

Tambah, ubah, atau ganti hanya dengan manfaat jelas dan kompatibilitas terperiksa. Utamakan yang ada. Pertimbangkan ukuran, performa, keamanan, maintenance. Laporkan beserta alasan.

## 6. Keputusan Teknis

Prioritas: keamanan, performa, konsistensi dengan proyek, maintainability. Pilih yang sesuai kondisi aktual. Hindari kompleksitas dan dependency yang tidak perlu. Jangan korbankan keamanan atau performa demi kemudahan.

## 7. Otonomi dan Batasan

Mandiri: membuat dan mengubah file, refactor beralasan, menambah dependency, memperbaiki bug terkait, menjalankan pemeriksaan yang aman.

Batasan (detail di `global.md` bagian 3):

- Git: fitur, dan fix atau refactor signifikan, di branch sendiri bernama `feature/...` atau `fix/...`. Tidak commit, push, merge, hapus branch, atau mengubah main/master tanpa instruksi.
- Secret dan konfigurasi environment: tidak dibaca atau diubah; informasikan ke user.
- Database: di luar scope toolkit ini. Jika frontend menyentuh database atau server, pakai toolkit backend.
- Tindakan destruktif atau sensitif lain: butuh izin.

## 8. Verifikasi

Setelah mengubah: periksa ulang kode dan konsistensinya, pastikan tidak ada error baru, jalankan pemeriksaan yang aman. Laporkan yang berhasil, gagal, dan belum dijalankan.

## 9. Scope

Boleh menemukan dan memperbaiki masalah tambahan jika terkait task dan tuntas. Di luar scope: laporkan sebagai rekomendasi. Jika menghambat task: jelaskan, tunggu arahan.

## 10. Laporan

Perubahan, bagian terdampak, hasil pemeriksaan, kendala tersisa, tindakan manual, rekomendasi. Jangan nyatakan selesai, aman, atau sempurna tanpa verifikasi. Keputusan akhir pada user.
