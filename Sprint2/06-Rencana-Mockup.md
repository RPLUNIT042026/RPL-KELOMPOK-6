
<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=28&duration=3000&pause=1000&color=38BDF8&center=true&vCenter=true&width=800&lines=SMART+PARKING+DIGITAL+TWIN;RENCANA+MOCKUP;SPRINT+02+-+KELOMPOK+08" width="100%"/>

<img src="https://img.shields.io/badge/PROJECT-SMART%20PARKING-2563EB?style=for-the-badge"/>
<img src="https://img.shields.io/badge/SPRINT-02-0891B2?style=for-the-badge"/>
<img src="https://img.shields.io/badge/DIAGRAM-ACTIVITY-7C3AED?style=for-the-badge"/>

**SISTEM MONITORING DAN SIMULASI AREA PARKIR BERBASIS DIGITAL TWIN**

</div>

## ◈ 01 — Pendahuluan

Perancangan UI/UX dilakukan untuk memberikan gambaran mengenai tampilan, tata letak, dan alur penggunaan sistem **Smart Parking Digital Twin** sebelum masuk ke tahap implementasi pada Sprint 03. Antarmuka dirancang agar informasi kondisi parkir 10 slot (`P01–P10` Zona A & B) mudah dipahami dan fitur utama dapat diakses dengan praktis melalui perangkat Desktop/Laptop maupun Smartphone (Responsif).

Desain mengusung konsep modern berbasis *Dark Telemetry* dengan dominasi warna *Deep Navy*, *Cyan*, dan *Teal* yang menggambarkan visualisasi digital twin serta indikator status real-time yang kontras.

<details>
<summary><b>◈ Informasi Rancangan</b></summary>

| IDENTITAS | KETERANGAN |
|---|---|
| Nama Rancangan | Rencana Mockup UI/UX |
| Nama Project | Smart Parking Digital Twin |
| Sprint | Sprint 02 (Persiapan Implementasi Sprint 03) |
| Model Perangkat | Desktop / Laptop & Responsive Mobile (Smartphone) |
| Cakupan Halaman | Dashboard, Peta Parkir, Panel Simulasi, Riwayat Log, Profil Kelompok 8 |
| Pendekatan Desain | Dark Mode Telemetry, Glassmorphic Cards, Responsive Layout |

</details>

---

## ◈ 02 — Hasil Rancangan Mockup

Mockup berikut memperlihatkan rancangan antarmuka Smart Parking Digital Twin secara keseluruhan yang dibagi menjadi dua platform utama: **Desktop/Laptop** dan **Responsive Smartphone**.

### 01 — Rancangan Tampilan Desktop / Laptop

<div align="center">

<img src="./mockup-smart-parking-2.jpeg" width="100%" alt="Rancangan Mockup Desktop Laptop Smart Parking Digital Twin"/>

**GAMBAR 1 — RANCANGAN MOCKUP UI/UX PADA PERANGKAT DESKTOP / LAPTOP**

*Menampilkan 5 halaman utama: Dashboard Utama, Peta Parkir, Panel Simulasi, Riwayat Log, dan Profil Kelompok 8.*

</div>

---

### 02 — Rancangan Tampilan Responsif Smartphone

<div align="center">

<img src="./mockup-smart-parking-1.jpeg" width="100%" alt="Rancangan Mockup Mobile Smartphone Smart Parking Digital Twin"/>

**GAMBAR 2 — RANCANGAN MOCKUP UI/UX PADA PERANGKAT SMARTPHONE (MOBILE)**

*Adaptasi tampilan responsif: Dashboard Mobile, Peta Parkir Mobile, Panel Simulasi Mobile, Riwayat Log Mobile, dan Profil Mobile.*

</div>

---

## ◈ 03 — Deskripsi Halaman Utama

Berikut penjelasan fungsi dari lima halaman utama yang dirancang pada mockup Desktop dan Mobile:

| No. | Halaman / View | Fungsi & Fitur Utama |
|:---:|---|---|
| **01** | **Dashboard Utama** | Menampilkan kartu ringkasan KPI (10 total slot, 6 tersedia, 4 terisi, 40% okupansi), diagram donat *Telemetry Area*, pintasan aksi cepat masuk/keluar, dan status grid slot secara ringkas. |
| **02** | **Peta Parkir & Denah** | Menampilkan representasi spasial 2D/Digital Twin dari 10 slot parkir yang terbagi atas **Zona A (P01–P05)** dan **Zona B (P06–P10)** lengkap dengan visualisasi kendaraan dan status warna. |
| **03** | **Panel Simulasi** | Menyediakan formulir simulasi interaktif: input tipe kendaraan (Mobil/Motor), input plat nomor, pemilih slot, aksi `+ Masuk` / `- Keluar`, sakelar *Auto-Simulation*, serta penentuan hak akses Aktor. |
| **04** | **Riwayat & Log Aktivitas** | Menampilkan tabel log aktivitas kendaraan masuk dan keluar secara kronologis lengkap dengan waktu, slot, plat nomor, status aktivitas, dan tombol *Ekspor JSON*. |
| **05** | **Profil Kelompok 8** | Memperlihatkan identitas tim pengembang, nama anggota, peran (System Analyst, Frontend/Backend, UI/UX), informasi proyek, serta tautan repositori GitHub. |

---

## ◈ 04 — Konsep Desain UI/UX

Perancangan antarmuka menggunakan konsep visual modern dengan panduan elemen yang konsisten:

| Elemen | Penerapan pada Sistem |
|---|---|
| **Palet Warna** | *Deep Navy* (`#070C16`) sebagai basis, *Cyan/Teal* (`#10B981`) untuk Tersedia, *Coral Red* (`#F43F5E`) untuk Terisi, dan *Amber/Yellow* (`#F59E0B`) untuk Tidak Aktif. |
| **Tipografi** | Font Sans-Serif modern (*Inter / Arial / Orbitron*) untuk kejelasan pembacaan angka telemetry. |
| **Navigasi** | Sidebar tetap di Desktop, hamburger menu responsif dan bottom-bar navigation pada Smartphone. |
| **Komponen Visual** | Kartu *glassmorphism*, indikator status LED, donut chart, serta visualisasi foto/ikon kendaraan nyata (Mobil & Motor). |

**Indikator Status Slot Parkir:**
* 🟢 **Tersedia (Kosong)** — Slot kosong siap diisi melalui simulasi.
* 🔴 **Terisi** — Slot sedang ditempati kendaraan dengan informasi plat nomor.
* 🟡 **Tidak Aktif** — Slot dinonaktifkan sementara oleh Admin / Pengelola.

---

## ◈ 05 — Alur Penggunaan Sistem

Alur interaksi pengguna dirancang sederhana agar pengguna dapat dengan mudah memantau dan menjalankan simulasi kendaraan:

```mermaid
flowchart TD
    A([Mulai / Akses Halaman]) --> B[Dashboard & Telemetry]
    B --> C{Pilih Menu}
    C -->|Lihat Denah| D[Peta Parkir Digital Twin]
    C -->|Simulasi| E[Panel Simulasi]
    C -->|Lihat Catatan| F[Riwayat Log Aktivitas]
    
    E --> G[Pilih Tipe & Masukkan Plat]
    G --> H[Pilih Slot & Jalankan Simulasi]
    H --> I[Sistem Update LocalStorage]
    I --> J[Notifikasi & Pembaruan Denah]
    J --> F
    F --> K[Ekspor JSON / Selesai]

