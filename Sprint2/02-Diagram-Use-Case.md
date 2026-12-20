<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=28&duration=3000&pause=1000&color=38BDF8&center=true&vCenter=true&width=800&lines=SMART+PARKING+DIGITAL+TWIN;DIAGRAM+USE+CASE;KELOMPOK+08+-+RPL" width="100%"/>

<img src="https://img.shields.io/badge/PROJECT-SMART%20PARKING-2563EB?style=for-the-badge"/>
<img src="https://img.shields.io/badge/PLATFORM-WEBSITE-0891B2?style=for-the-badge"/>
<img src="https://img.shields.io/badge/DIAGRAM-USE%20CASE-7C3AED?style=for-the-badge"/>

**SISTEM MONITORING DAN SIMULASI AREA PARKIR BERBASIS DIGITAL TWIN**

</div>

---

## ◈ 01 — USE CASE DIAGRAM

**UNDERSTANDING SYSTEM INTERACTIONS**  
*Menggambarkan interaksi aktor, hak akses, dan alur pembaruan data pada sistem Smart Parking Digital Twin.*

Use Case Diagram ini memetakan peran **Admin / Pengelola Parkir**, **Petugas Parkir**, dan **Pengguna Area Parkir** terhadap fitur pemantauan serta simulasi pada **Smart Parking Digital Twin**. Ketiganya digambarkan sebagai peran dari **Pengguna Sistem** yang dapat **Login** dan melihat dashboard, denah dan status slot, serta jumlah slot terisi dan kosong. Simulasi kendaraan masuk dan keluar serta preset skenario hanya ditujukan bagi Admin dan Petugas, sedangkan pengelolaan status slot dan riwayat khusus Admin. Pengguna dapat **Memesan Slot Parkir** dan **Keluar Parkir** untuk kendaraannya sendiri. Seluruh use case yang mengubah status slot terhubung dengan **Memperbarui Status Slot** hingga **Menyimpan ke LocalStorage**.

<details>
<summary><b>◈ Informasi Diagram</b></summary>

| IDENTITAS | KETERANGAN |
|---|---|
| Nama Diagram | Use Case Diagram |
| Nama Project | Smart Parking Digital Twin |
| Jenis Diagram | UML Behavioral Diagram |
| Platform | Website |
| Jumlah Aktor | 3 aktor (Admin / Pengelola Parkir, Petugas Parkir, Pengguna Area Parkir) yang merupakan peran dari Pengguna Sistem |

</details>

---

## ◈ 02 — SYSTEM ACTORS

**THE PEOPLE BEHIND THE SYSTEM**  
*Tiga peran utama dengan pembagian tugas dan hak akses pada sistem Smart Parking Digital Twin.*

<table>
<tr>
<td width="33%" align="center">

### ◉ ACTOR 01

**ADMIN / PENGELOLA PARKIR**

<img src="https://img.shields.io/badge/ROLE-FULL%20ACCESS-2563EB?style=flat-square"/>

</td>
<td width="33%" align="center">

### ◉ ACTOR 02

**PETUGAS PARKIR**

<img src="https://img.shields.io/badge/ROLE-OPERATION%20ACCESS-0891B2?style=flat-square"/>

</td>
<td width="33%" align="center">

### ◉ ACTOR 03

**PENGGUNA AREA PARKIR**

<img src="https://img.shields.io/badge/ROLE-BOOKING%20%26%20INFO-7C3AED?style=flat-square"/>

</td>
</tr>
</table>

| AKTOR | HAK AKSES & USE CASE |
|---|---|
| Admin / Pengelola Parkir | Login, Melihat Dasbor, Melihat Denah 10 Slot dan Status Slot, Melihat Jumlah Slot Terisi dan Kosong, Melihat/Mencari/Ekspor/Hapus Riwayat, Simulasi Kendaraan Masuk, Simulasi Kendaraan Keluar, Menerapkan Preset Skenario, dan Mengelola Status Slot (Tidak Aktif / Maintenance) |
| Petugas Parkir | Login, Melihat Dasbor, Melihat Denah 10 Slot dan Status Slot, Melihat Jumlah Slot Terisi dan Kosong, Simulasi Kendaraan Masuk, Simulasi Kendaraan Keluar, dan Menerapkan Preset Skenario |
| Pengguna Area Parkir | Login, Melihat Dasbor, Melihat Denah 10 Slot dan Status Slot, Melihat Jumlah Slot Terisi dan Kosong, Memesan Slot Parkir, dan Keluar Parkir *(hanya kendaraan yang dipesannya sendiri; tanpa simulasi kendaraan masuk/keluar bebas)* |

---

## ◈ 03 — USE CASE UML DIAGRAM

**SMART PARKING DIGITAL TWIN**  
*Visualisasi aktor, use case, dan relasi pembaruan status hingga penyimpanan ke LocalStorage.*

<div align="center">

<img src="./02-Diagram-Use-Case.png" width="100%" alt="Use Case UML Smart Parking Digital Twin"/>

<sub><b>FIGURE 01 — USE CASE DIAGRAM</b></sub>

</div>

---

## ◈ 04 — FUNCTIONAL IDENTIFICATION

**SYSTEM USE CASE & RELATION LIST**

Berikut daftar use case dan alur relasi yang terdapat pada diagram:

| NO. | USE CASE / RELASI | FUNGSI |
|:---:|---|---|
| 01 | Login | Memverifikasi akun demo dan menentukan peran aktif (semua peran) |
| 02 | Melihat Dasbor | Menampilkan ringkasan kondisi dan statistik area parkir |
| 03 | Melihat Denah 10 Slot dan Status Slot | Menampilkan tata letak 10 slot beserta status tiap slot (Tersedia, Terisi, Tidak Aktif) |
| 04 | Melihat Jumlah Slot Terisi dan Kosong | Menampilkan jumlah slot yang terisi serta slot yang kosong |
| 05 | Melihat, Mencari, Ekspor, dan Hapus Riwayat | Mengelola catatan riwayat perubahan status parkir (Admin) |
| 06 | Menerapkan Preset Skenario | Menerapkan skenario Default, Jam Sibuk, Parkir Penuh, atau Kosongkan Semua (Admin & Petugas) |
| 07 | Simulasi Kendaraan Masuk | Menjalankan simulasi kendaraan masuk area parkir (Admin & Petugas) |
| 08 | Simulasi Kendaraan Keluar | Menjalankan simulasi kendaraan keluar area parkir (Admin & Petugas) |
| 09 | Mengelola Status Slot | Menonaktifkan slot (maintenance) atau mengaktifkannya kembali (Admin) |
| 10 | Memesan Slot Parkir | Melakukan pemesanan slot parkir oleh pengguna area parkir |
| 11 | Keluar Parkir (kendaraan sendiri) | Mengeluarkan kendaraan dari slot yang dipesan oleh pengguna itu sendiri |
| 12 | Memperbarui Status Slot -> Menyimpan ke LocalStorage | Relasi `include`: simulasi masuk/keluar, pengelolaan status, pemesanan, dan keluar parkir memperbarui status slot, lalu perubahan disimpan ke `LocalStorage` |

---

## ◈ 05 — ACTOR INTERACTION & ACCESS DIFFERENCES

**HOW ACTORS INTERACT WITH THE SYSTEM**

<details>
<summary><b>01 — ADMIN / PENGELOLA PARKIR</b></summary>

Berinteraksi dengan login, melihat dasbor, melihat denah dan status slot, melihat jumlah slot terisi dan kosong, melihat/mencari/mengekspor/menghapus riwayat, simulasi kendaraan masuk dan keluar, menerapkan preset skenario, dan mengelola status slot.

</details>

<details>
<summary><b>02 — PETUGAS PARKIR</b></summary>

Berinteraksi dengan login, melihat dasbor, melihat denah dan status slot, melihat jumlah slot terisi dan kosong, simulasi kendaraan masuk dan keluar, serta menerapkan preset skenario. Petugas tidak dapat mengakses riwayat maupun menonaktifkan slot.

</details>

<details>
<summary><b>03 — PENGGUNA AREA PARKIR</b></summary>

Berinteraksi dengan login, melihat dasbor, melihat denah dan status slot, melihat jumlah slot terisi dan kosong, memesan slot parkir, serta mengeluarkan kendaraan yang dipesannya sendiri. Pengguna tidak terhubung dengan simulasi kendaraan masuk dan keluar bebas, preset, riwayat, maupun pengelolaan status slot, sehingga hak aksesnya jelas berbeda dari Admin dan Petugas.

</details>

---

## ◈ 06 — DIAGRAM OBJECTIVES

| OBJECTIVE | DESCRIPTION |
|:---:|---|
| **01** | Menetapkan hak akses Admin, Petugas, dan Pengguna Area Parkir secara jelas |
| **02** | Menyediakan use case **Memesan Slot Parkir** dan **Keluar Parkir** bagi Pengguna Area Parkir |
| **03** | Menggambarkan keterkaitan use case yang mengubah status (termasuk **Memesan Slot Parkir**) dengan **Memperbarui Status Slot** hingga penyimpanan ke `LocalStorage` |
| **04** | Memisahkan akses simulasi kendaraan masuk/keluar bebas agar khusus dimiliki Admin dan Petugas, serta pengelolaan status slot dan riwayat khusus Admin |

---

## ◈ 07 — CONCLUSION

**DEFINING THE SYSTEM INTERACTION**

Use Case Diagram Smart Parking Digital Twin memperjelas pembagian hak akses antaraktor, khususnya dengan menyertakan **Memesan Slot Parkir** dan **Keluar Parkir** bagi pengguna yang terhubung ke **Memperbarui Status Slot** dan penyimpanan ke `LocalStorage`. Pemisahan dari simulasi kendaraan masuk dan keluar bebas, preset, riwayat, serta pengelolaan status slot menegaskan perbedaan peran operasional Admin, Petugas, dan Pengguna pada sistem.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:080F1E,45:123B66,100:312E81&height=120&section=footer&text=SMART%20PARKING%20DIGITAL%20TWIN&fontSize=20&fontColor=FFFFFF&animation=fadeIn" width="100%"/>

**KELOMPOK 08 · REKAYASA PERANGKAT LUNAK**

<sub>SYSTEM ANALYSIS & DESIGN — USE CASE DIAGRAM</sub>

</div>
