<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=28&duration=3000&pause=1000&color=38BDF8&center=true&vCenter=true&width=800&lines=SMART+PARKING+DIGITAL+TWIN;DIAGRAM+SEQUENCE;SPRINT+02+-+KELOMPOK+08" width="100%"/>

<img src="https://img.shields.io/badge/PROJECT-SMART%20PARKING-2563EB?style=for-the-badge"/>
<img src="https://img.shields.io/badge/SPRINT-02-0891B2?style=for-the-badge"/>

**SISTEM MONITORING DAN SIMULASI AREA PARKIR BERBASIS DIGITAL TWIN**

</div>

---


## ◈ 01 — SEQUENCE OVERVIEW

### STEP-BY-STEP SYSTEM MESSAGE FLOW

*Urutan eksekusi dan pertukaran pesan antar komponen pada simulasi parkir digital.*


Sequence Diagram pada proyek **Smart Parking Digital Twin** memetakan alur interaksi berurutan antara aktor, antarmuka web, modul simulasi/pengelolaan, dan *Browser LocalStorage* pada sistem simulasi **tanpa sensor IoT fisik**. Lingkungan simulasi mencakup **10 slot parkir** (`P01–P10` pada Zona A dan Zona B) dengan status **Tersedia**, **Terisi**, dan **Tidak Aktif**, di mana seluruh perubahan status dan log aktivitas disimpan secara lokal pada *Browser LocalStorage*.

<details>
<summary><b>◈ Spesifikasi Teknis Diagram</b></summary>

<div align="center">

| ATRIBUT | DETAIL |
|---|---|
| Diagram | Sequence Diagram |
| Proyek | Smart Parking Digital Twin |
| Kategori | UML Interaction Diagram |
| Iterasi | Sprint 2 |
| Arsitektur Simulasi | Web Simulation (Tanpa IoT Fisik, Browser LocalStorage) |
| Cakupan Slot | 10 Slot (`P01–P10`, Zona A & B · Tersedia / Terisi / Tidak Aktif) |

</details>
---
</div>


## ◈ 02 — INTERACTION TRACKS

### CORE EXECUTION SCENARIOS

*Tiga jalur interaksi utama yang menopang simulasi area parkir.*

<table>
<tr>
<td width="33%" align="center">

### ⬡ TRACK 01

**VIEW & SEARCH**

<img src="https://img.shields.io/badge/SCOPE-DENAH%20%26%20SLOT%20INFO-2563EB?style=flat-square"/>

</td>
<td width="33%" align="center">

### ⬡ TRACK 02

**VEHICLE SIMULATION**

<img src="https://img.shields.io/badge/SCOPE-ENTRY%20%26%20EXIT%20FLOW-0891B2?style=flat-square"/>

</td>
<td width="33%" align="center">

### ⬡ TRACK 03

**CONTROL & HISTORY**

<img src="https://img.shields.io/badge/SCOPE-PRESET%2C%20STATUS%20%26%20JSON-7C3AED?style=flat-square"/>

</td>
</tr>
</table>

| JALUR ALUR | FUNGSI UTAMA |
|---|---|
| View & Search | Membaca data slot dari *LocalStorage* untuk melihat denah dan status slot, mencari slot atau plat kendaraan, melihat rekomendasi, serta mengecek ketersediaan. |
| Vehicle Simulation | Memproses simulasi kendaraan masuk ke slot **Tersedia** atau keluar dari slot **Terisi**, memperbarui status dan okupansi, mencatat log, dan menyimpan ke *LocalStorage*. |
| Control & History | Mengubah status slot (termasuk menandai **Tidak Aktif**), menjalankan preset kondisi parkir, serta melihat, mengekspor JSON, atau menghapus riwayat aktivitas. |

</div>
---

## ◈ 03 — SEQUENCE DIAGRAM VISUAL

<div align="center">

### SMART PARKING DIGITAL TWIN

*Visualisasi urutan pesan antar objek dan komponen sistem.*

<img src="./03-Diagram-Sequence (2).png" width="100%" alt="Sequence Diagram Smart Parking Digital Twin"/>

**FIGURE 01 — SEQUENCE DIAGRAM SMART PARKING DIGITAL TWIN**

</div>

---

## ◈ 04 — MESSAGE SEQUENCE MATRIX

### KEY PROCESS & STORAGE STEPS

Rangkuman urutan proses utama dari antarmuka pengguna hingga penyimpanan data di *Browser LocalStorage*.

| NO. | TAHAP SEQUENCE | MEKANISME PROSES |
|:---:|---|---|
| 01 | Muat Data Denah & Slot | UI meminta data slot (`P01–P10`) dari *LocalStorage* lalu memperbarui tampilan denah dan dashboard. |
| 02 | Pencarian Slot / Plat | Sistem menyaring slot aktif berdasarkan kode slot atau nomor/plat kendaraan yang dicari. |
| 03 | Cek Ketersediaan & Rekomendasi | Sistem mengecek slot berstatus **Tersedia** dan menyajikan rekomendasi slot kosong. |
| 04 | Simulasi Kendaraan Masuk | Sistem memastikan ada slot kosong, mengubah status menjadi **Terisi**, menambah log, dan menyimpan ke *LocalStorage*. |
| 05 | Simulasi Kendaraan Keluar | Sistem mengubah status slot **Terisi** menjadi **Tersedia**, menambah log, dan menyimpan ke *LocalStorage*. |
| 06 | Perubahan Status & Slot Tidak Aktif | Sistem menetapkan status **Tersedia**, **Terisi**, atau **Tidak Aktif** pada slot lalu menyimpannya ke *LocalStorage*. |
| 07 | Eksekusi Preset Parkir | Sistem menerapkan skenario preset kondisi parkir dan memperbarui statistik okupansi slot. |
| 08 | Manajemen Riwayat & JSON | Sistem menampilkan riwayat aktivitas, mengunduh ekspor JSON, atau menghapus riwayat sesuai aksi Admin. |

---

## ◈ 05 — SCENARIO BREAKDOWN

### DETAILED FLOW EXPLANATION

<details>
<summary><b>01 — ALUR INFORMASI, PENCARIAN & REKOMENDASI SLOT</b></summary>

Pengguna dan Petugas mengakses tampilan denah serta status slot (`P01–P10` Zona A & B) yang bersumber dari *Browser LocalStorage*. Pengguna dapat mencari slot atau plat kendaraan, melihat rekomendasi slot kosong, dan mengecek ketersediaan parkir secara langsung pada antarmuka web.

</details>

<details>
<summary><b>02 — ALUR SIMULASI KENDARAAN MASUK & KELUAR</b></summary>

Petugas memilih slot **Tersedia** untuk simulasi kendaraan masuk atau slot **Terisi** untuk simulasi kendaraan keluar. Modul simulasi memperbarui status slot, mencatat aktivitas ke riwayat, menyesuaikan ringkasan okupansi, dan menyimpan keadaan terbaru ke *Browser LocalStorage*.

</details>

<details>
<summary><b>03 — ALUR PENGELOLAAN SLOT, PRESET & RIWAYAT</b></summary>

Admin mengubah status slot ke **Tersedia**, **Terisi**, atau **Tidak Aktif**, menerapkan preset kondisi parkir, serta melihat, mengekspor JSON, atau menghapus catatan riwayat aktivitas yang tersimpan di *Browser LocalStorage*.

</details>

---

## ◈ 06 — KEY DESIGN OBJECTIVES

<div align="center">

| TUJUAN | URAIAN |
|:---:|---|
| **01** | Menjelaskan urutan interaksi dan pesan antar komponen sistem dari waktu ke waktu. |
| **02** | Memastikan konsistensi alur simulasi kendaraan masuk/keluar dan perubahan status slot. |
| **03** | Menggambarkan sinkronisasi status slot dan riwayat aktivitas pada *Browser LocalStorage*. |
| **04** | Menjadi rujukan teknis untuk perancangan komponen antarmuka, logika simulasi, dan pengujian. |

</div>

---

## ◈ 07 — SUMMARY & CLOSING

### SYSTEM INTERACTION CONCLUSION

Sequence Diagram **Smart Parking Digital Twin** memberikan gambaran runtut mengenai pertukaran pesan antar aktor, antarmuka web, modul simulasi/pengelolaan, dan *Browser LocalStorage* pada sistem simulasi tanpa sensor IoT fisik. Seluruh skenario informasi slot, simulasi kendaraan, pengaturan status maupun preset, dan pengelolaan riwayat saling terhubung selaras dengan Use Case dan Activity Diagram.

Dokumentasi ini menjadi pijakan penting sebelum tahap implementasi kode, integrasi alur, dan pengujian fungsional sistem.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:080F1E,45:123B66,100:312E81&height=120&section=footer&text=SMART%20PARKING%20DIGITAL%20TWIN&fontSize=20&fontColor=FFFFFF&animation=fadeIn" width="100%"/>

**KELOMPOK 08 · REKAYASA PERANGKAT LUNAK**

<sub>SYSTEM ANALYSIS & DESIGN — SPRINT 02</sub>

</div>
