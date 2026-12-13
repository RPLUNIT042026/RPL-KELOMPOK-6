
<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=28&duration=3000&pause=1000&color=38BDF8&center=true&vCenter=true&width=800&lines=SMART+PARKING+DIGITAL+TWIN;DIAGRAM+ACTIVITY;SPRINT+02+-+KELOMPOK+08" width="100%"/>

<img src="https://img.shields.io/badge/PROJECT-SMART%20PARKING-2563EB?style=for-the-badge"/>
<img src="https://img.shields.io/badge/SPRINT-02-0891B2?style=for-the-badge"/>
<img src="https://img.shields.io/badge/DIAGRAM-ACTIVITY-7C3AED?style=for-the-badge"/>


**SISTEM MONITORING DAN SIMULASI AREA PARKIR BERBASIS DIGITAL TWIN**

</div>

---
  
## ◈ 01 — ACTIVITY DIAGRAM

### UNDERSTANDING SYSTEM WORKFLOW

*Menggambarkan alur aktivitas dan proses kerja sistem Smart Parking Digital Twin.*


Activity Diagram merupakan diagram UML yang digunakan untuk menggambarkan urutan aktivitas dalam suatu sistem, mulai dari proses awal hingga proses selesai.

Pada proyek **Smart Parking Digital Twin**, Activity Diagram menjelaskan proses simulasi kendaraan masuk ke area parkir. Diagram ini menunjukkan bagaimana petugas berinteraksi dengan sistem, mulai dari memilih slot, memeriksa ketersediaan, memasukkan nomor kendaraan, hingga sistem memperbarui kondisi parkir.

<details>
<summary><b>◈ Informasi Diagram</b></summary>

<div align="center">

| IDENTITAS | KETERANGAN |
|---|---|
| Nama Diagram | Activity Diagram |
| Nama Project | Smart Parking Digital Twin |
| Jenis Diagram | UML Behavioral Diagram |
| Sprint | Sprint 02 |
| Proses | Simulasi Kendaraan Masuk |
| Aktor | Petugas dan Sistem |
| Penyimpanan | LocalStorage Browser |

</details>

</div

---
  
## ◈ 02 — ACTIVITY OVERVIEW

### SYSTEM PROCESS FLOW

*Alur utama simulasi kendaraan masuk ke area parkir.*

<div align="center">
  
| TAHAP | AKTIVITAS | PELAKU |
|:---:|---|---|
| 01 | Membuka halaman Smart Parking | Petugas |
| 02 | Menampilkan dashboard dan peta parkir | Sistem |
| 03 | Memilih slot parkir | Petugas |
| 04 | Memeriksa status slot | Sistem |
| 05 | Memeriksa ketersediaan slot | Sistem |
| 06 | Memasukkan nomor plat kendaraan | Petugas |
| 07 | Mengubah status slot menjadi Terisi | Sistem |
| 08 | Menyimpan riwayat aktivitas | Sistem |
| 09 | Memperbarui dashboard dan peta | Sistem |
| 10 | Menyelesaikan simulasi | Sistem |

</div>
---

## ◈ 03 — ACTIVITY UML DIAGRAM

<div align="center">

### SMART PARKING DIGITAL TWIN

*Visual representation of the vehicle entry simulation process.*

<img src="./03-Diagram-Activity (1).png" width="100%" alt="Activity Diagram Simulasi Kendaraan Masuk Smart Parking Digital Twin"/>

**FIGURE 01 — ACTIVITY DIAGRAM SIMULASI KENDARAAN MASUK**

</div>

---

## ◈ 04 — ACTIVITY DESCRIPTION

### EXPLANATION OF SYSTEM WORKFLOW

Berikut penjelasan setiap tahapan aktivitas yang terdapat pada Activity Diagram.

<details>
<summary><b>01 — INITIAL PROCESS</b></summary>

**Membuka Halaman Smart Parking**

Petugas membuka website Smart Parking Digital Twin untuk mulai menjalankan sistem.

**Menampilkan Dashboard dan Peta Parkir**

Sistem menampilkan dashboard yang berisi informasi kondisi parkir serta denah slot parkir pada Zona A dan Zona B.

**Memilih Slot Parkir**

Petugas memilih slot parkir yang akan digunakan untuk simulasi kendaraan masuk.

</details>

<details>
<summary><b>02 — SLOT AVAILABILITY CHECK</b></summary>

**Memeriksa Status Slot**

Sistem memeriksa status slot yang telah dipilih untuk mengetahui apakah slot dapat digunakan.

**Keputusan Ketersediaan Slot**

Pada tahap ini terdapat dua kemungkinan proses:

- **Jika slot tidak tersedia:** Sistem menampilkan informasi bahwa slot tidak tersedia. Petugas memilih slot lainnya dan proses pemeriksaan dilakukan kembali.
- **Jika slot tersedia:** Proses dilanjutkan ke tahap memasukkan nomor plat kendaraan.

</details>

<details>
<summary><b>03 — VEHICLE ENTRY PROCESS</b></summary>

**Memasukkan Nomor Plat Kendaraan**

Petugas memasukkan nomor plat kendaraan sebagai informasi kendaraan yang akan menggunakan slot parkir.

**Mengubah Status Slot**

Sistem memperbarui status slot dari *Tersedia* menjadi *Terisi* berdasarkan simulasi kendaraan masuk.

**Menyimpan Riwayat Aktivitas**

Sistem menyimpan informasi simulasi kendaraan ke dalam LocalStorage browser agar data aktivitas tetap tersedia pada browser yang digunakan.

**Memperbarui Dashboard**

Sistem memperbarui tampilan dashboard dan peta parkir sesuai dengan perubahan status slot.

</details>

<details>
<summary><b>04 — PROCESS COMPLETION</b></summary>

Setelah perubahan status dan penyimpanan aktivitas berhasil dilakukan, proses simulasi kendaraan masuk dinyatakan selesai. Informasi kondisi parkir yang terbaru dapat dilihat melalui dashboard dan peta parkir.

</details>

---

## ◈ 05 — DECISION & PROCESS RULES

### SLOT AVAILABILITY LOGIC

Dalam proses simulasi kendaraan masuk, sistem menerapkan beberapa kondisi berdasarkan status slot parkir.

| STATUS SLOT | KONDISI | TINDAKAN |
|---|---|---|
| <img src="https://img.shields.io/badge/TERSEDIA-16A34A?style=flat-square"/> | Slot dapat digunakan | Simulasi kendaraan masuk dapat dilanjutkan. |
| <img src="https://img.shields.io/badge/TERISI-DC2626?style=flat-square"/> | Slot telah digunakan | Petugas harus memilih slot lainnya. |
| <img src="https://img.shields.io/badge/TIDAK%20AKTIF-64748B?style=flat-square"/> | Slot tidak dapat digunakan | Petugas memilih slot lain. |

**Alur keputusan:**

- Kondisi tersedia → proses kendaraan masuk dilanjutkan.
- Kondisi terisi → sistem menampilkan informasi slot tidak tersedia.
- Kondisi tidak aktif → slot tidak dapat digunakan dalam simulasi.

---

## ◈ 06 — ACTIVITY COMPONENTS

### ELEMENTS USED IN THE DIAGRAM

| KOMPONEN | FUNGSI |
|---|---|
| Initial Node | Menandakan dimulainya aktivitas. |
| Activity / Action | Menunjukkan kegiatan yang dilakukan petugas atau sistem. |
| Decision Node | Menentukan percabangan berdasarkan ketersediaan slot. |
| Control Flow | Menunjukkan arah perpindahan dari satu aktivitas ke aktivitas lainnya. |
| Final Node | Menandakan seluruh proses telah selesai. |
| Swimlane | Memisahkan aktivitas Petugas dan Sistem. |

---

## ◈ 07 — DIAGRAM OBJECTIVES

<div align="center">

| OBJECTIVE | DESCRIPTION |
|:---:|---|
| **01** | Menggambarkan urutan proses simulasi kendaraan masuk. |
| **02** | Menjelaskan pembagian aktivitas petugas dan sistem. |
| **03** | Menunjukkan proses pengambilan keputusan berdasarkan status slot. |
| **04** | Menggambarkan perubahan data dan penyimpanan riwayat aktivitas. |
| **05** | Menjadi acuan dalam memahami alur kerja sistem. |

</div>

---

## ◈ 08 — CONCLUSION

### DEFINING THE SYSTEM WORKFLOW

Activity Diagram Smart Parking Digital Twin menggambarkan proses simulasi kendaraan masuk secara terstruktur, mulai dari pemilihan slot hingga pembaruan informasi parkir. Diagram ini memperlihatkan bagaimana sistem memeriksa ketersediaan slot, menangani kondisi slot yang tidak tersedia, serta memperbarui status dan menyimpan riwayat aktivitas setelah simulasi berhasil dilakukan.

Dengan adanya diagram ini, alur kerja sistem menjadi lebih mudah dipahami dan dapat digunakan sebagai acuan dalam proses pengembangan selanjutnya.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:080F1E,45:123B66,100:312E81&height=120&section=footer&text=SMART%20PARKING%20DIGITAL%20TWIN&fontSize=20&fontColor=FFFFFF&animation=fadeIn" width="100%"/>

**KELOMPOK 08 · REKAYASA PERANGKAT LUNAK**

<sub>SYSTEM ANALYSIS & DESIGN — SPRINT 02</sub>

</div>
