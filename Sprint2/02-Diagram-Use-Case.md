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

Use Case Diagram ini memetakan peran **Admin / Pengelola Parkir**, **Petugas Parkir**, dan **Pengguna Area Parkir** terhadap fitur pemantauan serta simulasi pada **Smart Parking Digital Twin**[cite: 12]. Alur **Memesan Slot Parkir** terhubung dengan **Memperbarui Status Slot** hingga **Menyimpan Status ke LocalStorage**, sedangkan simulasi kendaraan masuk dan keluar manual hanya ditujukan bagi Admin dan Petugas agar batas hak akses pengguna tetap terjaga[cite: 12].

<details>
<summary><b>◈ Informasi Diagram</b></summary>

| IDENTITAS | KETERANGAN |
|---|---|
| Nama Diagram | Use Case Diagram |
| Nama Project | Smart Parking Digital Twin |
| Jenis Diagram | UML Behavioral Diagram |
| Platform | Website |
| Jumlah Aktor | 3 aktor (Admin / Pengelola Parkir, Petugas Parkir, Pengguna Area Parkir) |

</details>[cite: 12]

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
| Admin / Pengelola Parkir | Melihat Dashboard, Melihat Denah 10 Slot, Melihat Status Slot, Melihat Jumlah Slot Terisi dan Kosong, Melihat Riwayat Perubahan Status, Simulasi Kendaraan Masuk, Simulasi Kendaraan Keluar, dan Mengelola Status Slot |
| Petugas Parkir | Melihat Dashboard, Melihat Denah 10 Slot, Melihat Status Slot, Melihat Jumlah Slot Terisi dan Kosong, Simulasi Kendaraan Masuk, dan Simulasi Kendaraan Keluar |
| Pengguna Area Parkir | Melihat Dashboard, Melihat Denah 10 Slot, Melihat Status Slot, Melihat Jumlah Slot Terisi dan Kosong, dan Memesan Slot Parkir *(tanpa simulasi kendaraan masuk/keluar manual)*[cite: 12]

---

## ◈ 03 — USE CASE UML DIAGRAM

**SMART PARKING DIGITAL TWIN**  
*Visualisasi aktor, use case, dan relasi pembaruan status hingga penyimpanan ke LocalStorage.*

<div align="center">

<img src="./02-Diagram-Use-Case.jpeg" width="100%" alt="Use Case UML Smart Parking Digital Twin"/>

<sub><b>FIGURE 01 — USE CASE DIAGRAM</b></sub>

</div>

---

## ◈ 04 — FUNCTIONAL IDENTIFICATION

**SYSTEM USE CASE & RELATION LIST**

Berikut daftar use case dan alur relasi yang terdapat pada diagram:

| NO. | USE CASE / RELASI | FUNGSI |
|:---:|---|---|
| 01 | Melihat Dashboard | Menampilkan ringkasan kondisi dan statistik area parkir |
| 02 | Melihat Denah 10 Slot | Menampilkan tata letak 10 slot parkir pada sistem |
| 03 | Melihat Status Slot | Menampilkan status masing-masing slot parkir |
| 04 | Melihat Jumlah Slot Terisi dan Kosong | Menampilkan jumlah slot yang terisi serta slot yang kosong |
| 05 | Melihat Riwayat Perubahan Status | Menampilkan catatan riwayat perubahan status parkir (Admin) |
| 06 | Simulasi Kendaraan Masuk | Menjalankan simulasi kendaraan masuk area parkir (Admin & Petugas) |
| 07 | Simulasi Kendaraan Keluar | Menjalankan simulasi kendaraan keluar area parkir (Admin & Petugas) |
| 08 | Mengelola Status Slot | Mengatur atau mengubah status slot parkir (Admin) |
| 09 | Memesan Slot Parkir | Melakukan pemesanan slot parkir oleh pengguna area parkir |
| 10 | Memperbarui Status Slot -> Menyimpan Status ke LocalStorage | Relasi alur yang memperbarui status slot dan menyimpan perubahan status ke `LocalStorage`[cite: 12]

---

## ◈ 05 — ACTOR INTERACTION & ACCESS DIFFERENCES

**HOW ACTORS INTERACT WITH THE SYSTEM**

<details>
<summary><b>01 — ADMIN / PENGELOLA PARKIR</b></summary>

Berinteraksi dengan melihat dashboard, melihat denah 10 slot, melihat status slot, melihat jumlah slot terisi dan kosong, melihat riwayat perubahan status, simulasi kendaraan masuk, simulasi kendaraan keluar, dan mengelola status slot.

</details>

<details>
<summary><b>02 — PETUGAS PARKIR</b></summary>

Berinteraksi dengan melihat dashboard, melihat denah 10 slot, melihat status slot, melihat jumlah slot terisi dan kosong, simulasi kendaraan masuk, dan simulasi kendaraan keluar.

</details>

<details>
<summary><b>03 — PENGGUNA AREA PARKIR</b></summary>

Berinteraksi dengan melihat dashboard, melihat denah 10 slot, melihat status slot, melihat jumlah slot terisi dan kosong, serta memesan slot parkir. Pengguna tidak terhubung dengan simulasi kendaraan masuk dan keluar manual agar hak aksesnya jelas berbeda dari Admin dan Petugas.

</details>[cite: 12]

---

## ◈ 06 — DIAGRAM OBJECTIVES

| OBJECTIVE | DESCRIPTION |
|:---:|---|
| **01** | Menetapkan hak akses Admin, Petugas, dan Pengguna Area Parkir secara jelas |
| **02** | Menyediakan use case **Memesan Slot Parkir** bagi Pengguna Area Parkir |
| **03** | Menggambarkan keterkaitan **Memesan Slot Parkir** dengan **Memperbarui Status Slot** hingga penyimpanan ke `LocalStorage` |
| **04** | Memisahkan akses simulasi kendaraan masuk/keluar manual agar khusus dimiliki Admin dan Petugas[cite: 12]

---

## ◈ 07 — CONCLUSION

**DEFINING THE SYSTEM INTERACTION**

Use Case Diagram Smart Parking Digital Twin memperjelas pembagian hak akses antaraktor, khususnya dengan menyertakan **Memesan Slot Parkir** bagi pengguna yang terhubung ke **Memperbarui Status Slot** dan penyimpanan ke `LocalStorage`[cite: 12]. Pemisahan dari simulasi kendaraan masuk dan keluar manual menegaskan perbedaan peran operasional Admin, Petugas, dan Pengguna pada sistem[cite: 12].

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:080F1E,45:123B66,100:312E81&height=120&section=footer&text=SMART%20PARKING%20DIGITAL%20TWIN&fontSize=20&fontColor=FFFFFF&animation=fadeIn" width="100%"/>

**KELOMPOK 08 · REKAYASA PERANGKAT LUNAK**

<sub>SYSTEM ANALYSIS & DESIGN — USE CASE DIAGRAM</sub>

</div>
