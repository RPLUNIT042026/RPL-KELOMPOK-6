<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=28&duration=3000&pause=1000&color=38BDF8&center=true&vCenter=true&width=800&lines=SMART+PARKING+DIGITAL+TWIN;DIAGRAM+KONTEKS;SPRINT+02+-+KELOMPOK+08" width="100%"/>

<img src="https://img.shields.io/badge/PROJECT-SMART%20PARKING-2563EB?style=for-the-badge"/>
<img src="https://img.shields.io/badge/SPRINT-02-0891B2?style=for-the-badge"/>
<img src="https://img.shields.io/badge/DIAGRAM-KONTEKS-7C3AED?style=for-the-badge"/>

**SISTEM MONITORING DAN SIMULASI AREA PARKIR BERBASIS DIGITAL TWIN**

</div>

## ◈ 01 — DIAGRAM KONTEKS

### UNDERSTANDING SYSTEM BOUNDARY

*Menggambarkan batasan sistem serta aliran data antara entitas eksternal dan Sistem Smart Parking Digital Twin.*

Diagram Konteks merupakan pemodelan tingkat tinggi yang memandang keseluruhan perangkat lunak sebagai satu proses utama (`0 — SISTEM SMART PARKING DIGITAL TWIN`) dan menunjukkan interaksi aliran data masuk maupun keluar dengan entitas luar.

Pada proyek **Smart Parking Digital Twin**, sistem berjalan sebagai simulasi berbasis web **tanpa sensor IoT fisik** dengan cakupan **10 slot parkir** (`P01–P10` pada Zona A dan Zona B; status *Tersedia*, *Terisi*, dan *Tidak Aktif*) serta penyimpanan data pada *Browser LocalStorage*.

<details>
<summary><b>◈ Informasi Diagram</b></summary>

| IDENTITAS | KETERANGAN |
|---|---|
| Nama Diagram | Diagram Konteks |
| Nama Project | Smart Parking Digital Twin |
| Jenis Diagram | Context Diagram (DFD Level 0) |
| Sprint | Sprint 02 |
| Proses Utama | 0 — Sistem Smart Parking Digital Twin |
| Entitas Eksternal | Admin / Pengelola Parkir, Petugas Parkir, Pengguna Area Parkir |
| Penyimpanan Data | LocalStorage Browser |

</details>

---

## ◈ 02 — CONTEXT OVERVIEW

<div align="center">

### EXTERNAL ENTITIES & DATA FLOWS

*Ringkasan aliran permintaan dan informasi antara entitas eksternal dengan sistem.*

| ENTITAS EKSTERNAL | ALIRAN DATA MASUK KE SISTEM | ALIRAN DATA KELUAR DARI SISTEM |
|---|---|---|
| **Admin / Pengelola Parkir** | Login, permintaan monitoring, simulasi masuk/keluar, preset, ubah status slot, kelola riwayat | Hasil autentikasi dan peran, status 10 slot, jumlah slot, hasil simulasi, riwayat, ekspor JSON |
| **Petugas Parkir** | Login, permintaan monitoring, simulasi masuk/keluar, preset | Hasil autentikasi dan peran, status 10 slot, jumlah slot, hasil simulasi parkir |
| **Pengguna Area Parkir** | Login, permintaan informasi parkir, pesan slot, keluar parkir | Hasil autentikasi dan peran, ketersediaan slot, denah parkir, konfirmasi pemesanan |

</div>

---

## ◈ 03 — CONTEXT UML / DFD DIAGRAM

<div align="center">

### SMART PARKING DIGITAL TWIN

*Visual representation of external entities and data flows around the main system.*

<img src="./01-Diagram-Konteks.png" width="100%" alt="Diagram Konteks Sistem Smart Parking Digital Twin"/>

**FIGURE 01 — DIAGRAM KONTEKS SISTEM SMART PARKING DIGITAL TWIN**

</div>

---

## ◈ 04 — ENTITY & FLOW DESCRIPTION

### EXPLANATION OF SYSTEM INTERACTIONS

Berikut penjelasan aliran interaksi setiap entitas eksternal terhadap proses utama `0 — SISTEM SMART PARKING DIGITAL TWIN`.

<details>
<summary><b>01 — ADMIN / PENGELOLA PARKIR</b></summary>

**Aliran ke Sistem**

Mengirimkan kredensial login dan permintaan monitoring, menjalankan simulasi kendaraan masuk/keluar, menerapkan preset skenario, mengubah status slot (Tidak Aktif/maintenance), serta mengelola riwayat aktivitas (mencari, mengekspor, dan menghapus).

**Aliran dari Sistem**

Menerima hasil autentikasi beserta perannya, informasi status 10 slot, jumlah slot kosong dan terisi, hasil simulasi, riwayat aktivitas, dan berkas ekspor JSON.

</details>

<details>
<summary><b>02 — PETUGAS PARKIR</b></summary>

**Aliran ke Sistem**

Mengirimkan kredensial login dan permintaan monitoring, menjalankan simulasi kendaraan masuk/keluar, serta menerapkan preset skenario.

**Aliran dari Sistem**

Menerima hasil autentikasi beserta perannya, informasi status 10 slot, jumlah slot, dan hasil simulasi parkir yang telah diproses sistem.

</details>

<details>
<summary><b>03 — PENGGUNA AREA PARKIR</b></summary>

**Aliran ke Sistem**

Mengirimkan kredensial login, permintaan informasi parkir untuk mengetahui kondisi area parkir, permintaan pemesanan slot, dan permintaan keluar parkir untuk kendaraan yang dipesannya sendiri.

**Aliran dari Sistem**

Menerima hasil autentikasi beserta perannya, informasi ketersediaan slot, denah area parkir, dan konfirmasi pemesanan.

</details>

---

## ◈ 05 — SYSTEM SCOPE & CHARACTERISTICS

### SIMULATION ENVIRONMENT RULES

| ASPEK | KONDISI SISTEM | KETERANGAN |
|---|---|---|
| <img src="https://img.shields.io/badge/SENSOR-TANPA%20IOT%20FISIK-2563EB?style=flat-square"/> | Simulasi Web | Seluruh proses monitoring dan simulasi kendaraan berjalan di aplikasi web tanpa sensor IoT fisik. |
| <img src="https://img.shields.io/badge/SLOT%20PARKIR-10%20SLOT%20(P01--P10)-0891B2?style=flat-square"/> | Zona A & Zona B | Mencakup 10 slot parkir dengan status Tersedia, Terisi, dan Tidak Aktif. |
| <img src="https://img.shields.io/badge/PENYIMPANAN-LOCALSTORAGE-7C3AED?style=flat-square"/> | Penyimpanan Lokal Browser | Menyimpan kondisi slot dan riwayat aktivitas pada peramban klien. |

---

## ◈ 06 — DIAGRAM COMPONENTS

### ELEMENTS USED IN THE DIAGRAM

| KOMPONEN | FUNGSI |
|---|---|
| External Entity | Merepresentasikan aktor/pihak luar yang berinteraksi dengan sistem (*Admin / Pengelola Parkir*, *Petugas Parkir*, *Pengguna Area Parkir*). |
| Main Process (`0`) | Merepresentasikan keseluruhan sistem (`0 SISTEM SMART PARKING DIGITAL TWIN`). |
| Incoming Data Flow | Menunjukkan login, permintaan monitoring, input simulasi, pengelolaan, dan pemesanan yang dikirim entitas ke sistem. |
| Outgoing Data Flow | Menunjukkan hasil autentikasi, status slot, hasil simulasi, riwayat, ketersediaan, denah, dan konfirmasi pemesanan yang diberikan sistem. |

---

## ◈ 07 — DIAGRAM OBJECTIVES

<div align="center">

| OBJECTIVE | DESCRIPTION |
|:---:|---|
| **01** | Menetapkan batasan sistem Smart Parking Digital Twin secara menyeluruh. |
| **02** | Mengidentifikasi entitas eksternal yang berinteraksi dengan sistem. |
| **03** | Menggambarkan aliran data masuk dan keluar pada setiap entitas. |
| **04** | Memperjelas perbedaan peran informasi antara Admin, Petugas, dan Pengguna Area Parkir. |
| **05** | Menjadi acuan awal sebelum merinci ke diagram dan spesifikasi sistem berikutnya. |

</div>

---

## ◈ 08 — CONCLUSION

### DEFINING THE SYSTEM BOUNDARY

Diagram Konteks Smart Parking Digital Twin memperjelas batasan proses utama sistem serta aliran permintaan dan informasi bagi Admin / Pengelola Parkir, Petugas Parkir, dan Pengguna Area Parkir, termasuk perbedaan hak akses: Admin dapat mengelola status slot dan riwayat, Petugas menjalankan simulasi, dan Pengguna memesan slot.

Dengan pemetaan ini, ruang lingkup sistem simulasi parkir berbasis web menjadi lebih terarah dan selaras dengan diagram UML lainnya pada Sprint 02.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:080F1E,45:123B66,100:312E81&height=120&section=footer&text=SMART%20PARKING%20DIGITAL%20TWIN&fontSize=20&fontColor=FFFFFF&animation=fadeIn" width="100%"/>

**KELOMPOK 08 · REKAYASA PERANGKAT LUNAK**

<sub>SYSTEM ANALYSIS & DESIGN — SPRINT 02</sub>

</div>
