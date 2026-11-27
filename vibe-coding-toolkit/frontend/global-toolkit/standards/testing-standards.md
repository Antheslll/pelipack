# Testing — Frontend

Uji sesuai scope dan risiko. Perilaku yang dilihat user, bukan detail implementasi. Jangan klaim teruji jika tidak dijalankan.

- **Tingkat:** component dan logic (action, hook, util) · integrasi dengan API (mock atau environment test) · end-to-end alur user · regression area terkait.
- **Per workstream:** lint, type check, build, test yang relevan, lalu cek tampilan dan interaksi di browser pada ukuran mobile dan desktop.
- **Skenario jika relevan:** loading, kosong, error API, input tidak valid, tidak login, data panjang, gambar gagal dimuat, navigasi aktif, aksesibilitas dasar (alt, label, keyboard).
- **Automated:** ikuti framework test proyek; jangan tambah framework tanpa alasan. Test tidak rapuh.
- **Manual:** jika automated tidak ada, cek di browser dan bedakan jelas dari automated di laporan.
- **Gagal:** cari penyebab, perbaiki dalam scope, jangan lemahkan atau lewati test.

**Selesai jika:** pemeriksaan relevan dijalankan, tanpa regresi, area belum teruji dilaporkan dengan alasan.
