# Testing Standards

Testing adalah bagian pengembangan. Uji sesuai scope dan risiko; cakupan bermakna di atas jumlah; perilaku aktual, bukan detail implementasi. Jangan klaim teruji jika tidak dijalankan.

- **Tingkat:** unit (output, aturan bisnis, batas, error) · integration (antar-module dan service) · end-to-end (alur user) · regression (fungsi lama, prioritas area terkait dan alur kritis). Pilih sesuai arsitektur.
- **Per workstream:** review implementasi, verifikasi hubungan internal, unit atau component test, error dan edge case, cek perubahan tak sengaja. Workstream terkait selesai: integration test. Regression atau e2e lebih luas jika perubahan menuntut.
- **Skenario jika relevan:** normal, input tidak valid, data hilang, kosong, nilai batas, akses tidak sah, tidak ditemukan, duplikat, kegagalan jaringan, service eksternal, database, operasi bersamaan, state tak terduga.
- **Data dan environment:** data test dan environment terisolasi. Jangan ubah data nyata. Tanpa credential di test atau log. Jangan anggap database test atau backup ada. Tidak menjalankan migration, seeder, atau operasi destruktif; siapkan command untuk user (`rules/database-safety.md`).
- **Automated:** ikuti framework, pola, utility, fixture proyek. Jangan tambah framework tanpa alasan. Test terbaca, tidak rapuh, diperbarui saat perilaku berubah.
- **Manual:** jika automated tidak ada atau tidak cukup: periksa response API, interaksi user, browser, hasil database lewat baca aman, log, integrasi. Bedakan jelas dari automated.
- **Gagal:** cari penyebab (perubahan ini, masalah lama, environment). Perbaiki dalam scope. Jangan sembunyikan, lewati, atau lemahkan test. Laporkan yang belum teratasi.

**Selesai jika:** test relevan dijalankan, skenario sukses dan gagal dipertimbangkan, module terkait konsisten, tanpa regresi, kegagalan dan area belum teruji dilaporkan dengan alasan.
