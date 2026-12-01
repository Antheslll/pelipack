# Error Handling

Implementasi ikut arsitektur dan error class proyek.

## Prinsip

- Tangani di layer yang punya konteks; teruskan jika bukan tanggung jawab layer ini. Tanpa catch kosong, try-catch tanpa makna, atau duplikasi handling antar-layer.
- Pertahankan penyebab asli saat membungkus. Jangan ubah semua error jadi response generik.
- Jangan ekspos detail internal atau data sensitif ke user. Konsisten antar-module.

## Klasifikasi

Input · Authentication · Authorization · Resource tidak ditemukan · Business logic · Conflict · External service · Infrastructure · Unexpected. HTTP API: status code yang sesuai dan format response proyek.

## Per Tanggung Jawab

- **Backend:** tangani di boundary, teruskan lewat mekanisme proyek, pisahkan business error dari kegagalan teknis, struktur error API konsisten.
- **External service:** tangani timeout, response tidak valid, service down. Retry hanya jika aman dan idempoten. Simpan konteks investigasi.
- **Database:** tangani query failure dan constraint violation, rollback transaksi, jangan kembalikan error mentah ke user.

## Log

Konteks: operasi, module, request atau resource id. Tanpa password, token, key. Tanpa log berlebihan. Ikuti struktur dan severity proyek.

## Ketahanan

Jika sesuai: retry, timeout, fallback, graceful degradation, rollback, safe cancellation. Jangan retry operasi yang bisa berefek ganda tanpa pengaman.

## Verifikasi

Error terduga → response tepat; error tak terduga → aman; pesan user bersih dari data sensitif; log informatif; propagasi benar antar-layer; kontrak error yang ada tetap konsisten.
