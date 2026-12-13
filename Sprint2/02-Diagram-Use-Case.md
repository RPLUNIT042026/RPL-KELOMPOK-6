<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=28&duration=3000&pause=1000&color=38BDF8&center=true&vCenter=true&width=800&lines=SMART+PARKING+DIGITAL+TWIN;DIAGRAM+USE+CASE;SPRINT+02+-+KELOMPOK+08" width="100%"/>

<img src="https://img.shields.io/badge/PROJECT-SMART%20PARKING-2563EB?style=for-the-badge"/>
<img src="https://img.shields.io/badge/SPRINT-02-0891B2?style=for-the-badge"/>
<img src="https://img.shields.io/badge/DIAGRAM-USE CASE-7C3AED?style=for-the-badge"/>

**SISTEM MONITORING DAN SIMULASI AREA PARKIR BERBASIS DIGITAL TWIN**

</div>

---

## ◈ 01 — USE CASE DIAGRAM

**UNDERSTANDING SYSTEM INTERACTIONS**  
*Menggambarkan hubungan aktor dengan fungsi utama sistem Smart Parking Digital Twin.*

Use Case Diagram menggambarkan interaksi antara aktor eksternal dengan fungsionalitas di dalam batas sistem **Smart Parking Digital Twin**[cite: 12]. Pada diagram ini, proses simulasi kendaraan masuk dan keluar mencakup pembaruan status slot (`include`), yang selanjutnya menyertakan penyimpanan status ke `LocalStorage` (`include`)[cite: 12].

<details>
<summary><b>◈ Informasi Diagram</b></summary>

| IDENTITAS | KETERANGAN |
|---|---|
| Nama Diagram | Use Case Diagram |
| Nama Project | Smart Parking Digital Twin |
| Jenis Diagram | UML Behavioral Diagram |
| Sprint | Sprint 2 |
| Platform | Website |
| Jumlah Aktor | 3 aktor (Admin / Pengelola Parkir, Petugas Parkir, Pengguna Area Parkir) |

</details>

---

## ◈ 02 — SYSTEM ACTORS

**THE PEOPLE BEHIND THE SYSTEM**  
*Tiga peran utama yang berinteraksi dengan sistem Smart Parking Digital Twin.*

<table>
<tr>
<td width="33%" align="center">

### ◉ ACTOR 01

**ADMIN / PENGELOLA PARKIR**

<img src="https://img.shields.io/badge/ROLE-SYSTEM%20MANAGEMENT-2563EB?style=flat-square"/>

</td>
<td width="33%" align="center">

### ◉ ACTOR 02

**PETUGAS PARKIR**

<img src="https://img.shields.io/badge/ROLE-PARKING%20OPERATION-0891B2?style=flat-square"/>

</td>
<td width="33%" align="center">

### ◉ ACTOR 03

**PENGGUNA AREA PARKIR**

<img src="https://img.shields.io/badge/ROLE-PARKING%20INFORMATION-7C3AED?style=flat-square"/>

</td>
</tr>
</table>

| AKTOR | TANGGUNG JAWAB PADA DIAGRAM |
|---|---|
| Admin / Pengelola Parkir | Melihat riwayat perubahan status, menjalankan simulasi kendaraan masuk dan keluar, melihat dashboard, melihat denah 10 slot, dan melihat status slot |
| Petugas Parkir | Menjalankan simulasi kendaraan masuk dan keluar, melihat dashboard, melihat denah 10 slot, dan melihat status slot |
| Pengguna Area Parkir | Melihat dashboard, melihat denah 10 slot, melihat status slot, melihat jumlah slot terisi, dan melihat jumlah slot kosong |[cite: 12]

---

## ◈ 03 — USE CASE UML DIAGRAM

**SMART PARKING DIGITAL TWIN**  
*Visualisasi aktor, relasi include, dan use case pada batas sistem.*

<div align="center">

<img src="./02-Diagram-Use-Case.jpeg" width="100%" alt="Use Case UML Smart Parking Digital Twin"/>

<sub><b>FIGURE 01 — USE CASE DIAGRAM</b></sub>

</div>

---

## ◈ 04 — FUNCTIONAL IDENTIFICATION

**SYSTEM USE CASE LIST**

Berikut daftar use case dan relasi `include` yang terdapat pada diagram:

| NO. | USE CASE / RELASI | FUNGSI |
|:---:|---|---|
| 01 | Melihat Riwayat Perubahan Status | Menampilkan catatan riwayat perubahan status parkir |
| 02 | Simulasi Kendaraan Masuk | Menjalankan simulasi kendaraan memasuki area parkir |
| 03 | Simulasi Kendaraan Keluar | Menjalankan simulasi kendaraan meninggalkan area parkir |
| 04 | Melihat Dashboard | Menampilkan ringkasan informasi utama sistem parkir |
| 05 | Melihat Denah 10 Slot | Menampilkan tata letak 10 slot parkir pada sistem |
| 06 | Melihat Status Slot | Menampilkan kondisi atau status masing-masing slot parkir |
| 07 | Melihat Jumlah Slot Terisi | Menampilkan total slot yang sedang terisi |
| 08 | Melihat Jumlah Slot Kosong | Menampilkan total slot yang masih kosong |
| 09 | Memperbarui Status Slot (`include`) | Proses yang disertakan saat simulasi kendaraan masuk maupun keluar untuk memperbarui status slot |
| 10 | Menyimpan Status ke LocalStorage (`include`) | Proses yang disertakan setelah memperbarui status slot untuk menyimpan data ke `LocalStorage` |[cite: 12]

---

## ◈ 05 — ACTOR INTERACTION

**HOW ACTORS INTERACT WITH THE SYSTEM**

<details>
<summary><b>01 — ADMIN / PENGELOLA PARKIR</b></summary>

Berinteraksi dengan fungsi melihat riwayat perubahan status, simulasi kendaraan masuk, simulasi kendaraan keluar, melihat dashboard, melihat denah 10 slot, dan melihat status slot[cite: 12].

</details>

<details>
<summary><b>02 — PETUGAS PARKIR</b></summary>

Berinteraksi dengan fungsi simulasi kendaraan masuk, simulasi kendaraan keluar, melihat dashboard, melihat denah 10 slot, dan melihat status slot[cite: 12].

</details>

<details>
<summary><b>03 — PENGGUNA AREA PARKIR</b></summary>

Berinteraksi dengan fungsi melihat dashboard, melihat denah 10 slot, melihat status slot, melihat jumlah slot terisi, dan melihat jumlah slot kosong[cite: 12].

</details>

---

## ◈ 06 — DIAGRAM OBJECTIVES

| OBJECTIVE | DESCRIPTION |
|:---:|---|
| **01** | Mengidentifikasi aktor yang berinteraksi dengan sistem Smart Parking Digital Twin |
| **02** | Menggambarkan fungsi utama pemantauan slot, denah 10 slot, dan simulasi kendaraan |
| **03** | Menunjukkan alur relasi `include` dari simulasi kendaraan masuk/keluar ke pembaruan status dan penyimpanan ke `LocalStorage` |
| **04** | Menjadi acuan analisis kebutuhan fungsional pada Sprint 2 |[cite: 12]

---

## ◈ 07 — CONCLUSION

**DEFINING THE SYSTEM INTERACTION**

Use Case Diagram Smart Parking Digital Twin memperjelas pembagian akses tiap aktor terhadap pemantauan dashboard, denah 10 slot, status serta jumlah slot, riwayat perubahan status, dan simulasi kendaraan masuk/keluar[cite: 12]. Relasi `include` juga menegaskan bahwa simulasi kendaraan masuk dan keluar menyertakan pembaruan status slot serta penyimpanan ke `LocalStorage`[cite: 12].

Diagram ini menjadi landasan fungsional sebelum melangkah ke perancangan dan pengembangan sistem berikutnya.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:080F1E,45:123B66,100:312E81&height=120&section=footer&text=SMART%20PARKING%20DIGITAL%20TWIN&fontSize=20&fontColor=FFFFFF&animation=fadeIn" width="100%"/>

**KELOMPOK 08 · REKAYASA PERANGKAT LUNAK**

<sub>SYSTEM ANALYSIS & DESIGN — SPRINT 02</sub>

</div>
