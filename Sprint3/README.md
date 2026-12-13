# Sprint 3 — Implementasi Website Smart Parking Digital Twin

Implementasi antarmuka web interaktif untuk proyek **Smart Parking Digital Twin** oleh **Kelompok 8 (RPL Kelas 04)** dengan tema **Cyberpunk Lab** (mengikuti identitas visual repositori GitHub) yang dipadukan dengan konsep **Modern Digital Dashboard** pada rancangan Sprint 2.

## Struktur Folder
```text
Sprint 3/
├── index.html       # Struktur utama dashboard, peta digital, simulasi, riwayat, & profil tim
├── css/
│   └── styles.css   # Styling Cyberpunk Neon, status warna slot, animasi & layout responsif
├── js/
│   └── app.js       # Logika Digital Twin 10 slot, Sequence check, Auto-Sim, & LocalStorage
└── README.md
```

## Fitur Utama
1. **Dashboard Real-Time & Live Analytics**: Menampilkan total 10 slot, jumlah slot tersedia (hijau), slot terisi (merah), slot tidak aktif (abu-abu), radial gauge `Kapasitas Area`, breakdown Zona A/B, grafik **Tren Okupansi Real-Time** (SVG), dan ringkasan aktivitas terbaru.
2. **Peta Digital Interaktif (P01 – P10)**: Visualisasi Zona A (`P01–P05`) dan Zona B (`P06–P10`) dengan animasi palang gerbang masuk/keluar, pencarian slot/plat, tombol **Rekomendasi Slot**, filter status, animasi kendaraan, dan modal inspeksi sensor digital twin saat slot diklik.
3. **Simulasi Parkir & Sequence Flow**:
   - Simulasi kendaraan masuk dan keluar (manual per slot atau quick action).
   - Simulasi cek ketersediaan & pemesanan slot sesuai Sequence Diagram Sprint 2 (termasuk notifikasi *Parkir Penuh*).
   - Preset skenario cepat (*Default*, *Jam Sibuk*, *Parkir Penuh*, *Kosongkan Semua*), mode **Auto-Simulasi**, serta opsi **SFX** (Web Audio API) dan pintasan keyboard `1`–`5`.
4. **Multi-Aktor & Riwayat Aktivitas**: Simulasi hak akses **Admin / Pengelola**, **Petugas Parkir**, dan **Pengguna Area Parkir**, lengkap dengan tabel riwayat yang dapat dicari dan diekspor ke JSON.
5. **Persistensi LocalStorage**: Seluruh perubahan status slot dan riwayat tersimpan otomatis pada browser.

## Cara Menjalankan
- Buka langsung file `index.html` melalui web browser, **atau**
- Jalankan server lokal di folder `Sprint 3`:
  ```bash
  python -m http.server 8080
  ```
  lalu buka `http://localhost:8080`.
