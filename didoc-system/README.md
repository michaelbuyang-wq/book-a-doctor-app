# Didoc - Modern Digital Healthcare & Appointment System (v2)

Sistem pemesanan dokter dan antrean rumah sakit digital berbasis **Express.js**, **MongoDB**, **HTML5**, dan **CSS3** dengan arsitektur **Single Unified Login** (`index.html`) yang secara otomatis mengarahkan pengguna ke dashboard sesuai perannya:
- **Pasien** -> `patient.html` (Cari dokter, booking slot waktu, pantau nomor antrean & estimasi tunggu, lihat catatan medis, batalkan janji).
- **Dokter** -> `doctor.html` (Kelola jadwal praktik & status ketersediaan real-time, panggil pasien, input diagnosis/catatan medis).
- **Admin** -> `admin.html` (Verifikasi/approval pendaftaran dokter baru, pantau seluruh statistik & kontrol janji temu rumah sakit).

## Cara Menjalankan
1. Jalankan `npm install` di dalam folder `didoc-system`.
2. Pastikan MongoDB aktif (`mongodb://127.0.0.1:27017`).
3. Jalankan server dengan `npm start`.
4. Buka `http://localhost:3000` (otomatis membuka halaman Login terpadu).

## Akun Demo (Password semua akun: `123456`)
- **Pasien**: `pasien@didoc.com`
- **Dokter**: `andi@didoc.com`
- **Admin**: `admin@didoc.com`
