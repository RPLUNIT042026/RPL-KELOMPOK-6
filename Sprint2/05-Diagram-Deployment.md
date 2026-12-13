
<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Orbitron&weight=700&size=28&duration=3000&pause=1000&color=38BDF8&center=true&vCenter=true&width=800&lines=SMART+PARKING+DIGITAL+TWIN;DIAGRAM+DEPLOYMENT;SPRINT+02+-+KELOMPOK+08" width="100%"/>

<img src="https://img.shields.io/badge/PROJECT-SMART%20PARKING-2563EB?style=for-the-badge"/>
<img src="https://img.shields.io/badge/SPRINT-02-0891B2?style=for-the-badge"/>
<img src="https://img.shields.io/badge/DIAGRAM-ACTIVITY-7C3AED?style=for-the-badge"/>

**SISTEM MONITORING DAN SIMULASI AREA PARKIR BERBASIS DIGITAL TWIN**

</div>

---

## ◈ 01 — Deskripsi Diagram

Deployment Diagram menggambarkan bagaimana aplikasi **Smart Parking Digital Twin** dijalankan dan diakses melalui perangkat pengguna. Diagram ini memperlihatkan hubungan antara web hosting, perangkat klien, web browser, modul aplikasi, serta penyimpanan data menggunakan LocalStorage.

Sistem dibuat berbasis web sehingga pengguna dapat mengakses fitur monitoring dan simulasi parkir melalui browser tanpa memerlukan instalasi aplikasi tambahan.

## ◈ 02 — Deployment Diagram

<div align="center">

<img src="./05-Diagram-Deployment.png" width="100%" alt="Deployment Diagram Smart Parking Digital Twin"/>

**Gambar 5. Deployment Diagram Smart Parking Digital Twin**

</div>

## ◈ 03 — Komponen Deployment

| Komponen | Keterangan |
|:---|:---|
| **Web Hosting / Server Statis** | Menyediakan berkas aplikasi agar dapat diakses melalui internet. |
| **Berkas Aplikasi Web** | Berisi HTML, CSS, dan JavaScript yang membentuk sistem. |
| **Perangkat Klien** | Perangkat yang digunakan untuk membuka aplikasi. |
| **Web Browser** | Menjalankan aplikasi dan menampilkan antarmuka sistem. |
| **UI Dashboard & Denah** | Menampilkan dashboard dan denah sepuluh slot parkir. |
| **Modul Simulasi & Kontrol** | Memproses simulasi kendaraan masuk, keluar, dan perubahan status slot. |
| **Browser LocalStorage** | Menyimpan data slot dan riwayat aktivitas secara lokal pada browser. |

## ◈ 04 — Alur Deployment Sistem

Alur penerapan sistem berdasarkan diagram adalah sebagai berikut:

1. Berkas aplikasi web disimpan pada layanan web hosting atau server statis.
2. Pengguna membuka website melalui perangkat klien menggunakan web browser.
3. Browser mengambil dan menjalankan berkas aplikasi melalui HTTP/HTTPS.
4. UI Dashboard dan Denah menampilkan informasi kondisi area parkir.
5. Ketika pengguna menjalankan simulasi, UI mengirimkan aksi ke Modul Simulasi dan Kontrol.
6. Modul memproses perubahan status slot dan membaca atau menyimpan data melalui Browser LocalStorage.
7. Hasil perubahan ditampilkan kembali pada dashboard dan denah parkir.

## ◈ 05 — Teknologi yang Digunakan

<div align="center">

| Teknologi | Penggunaan |
|:---:|:---|
| ![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white) | Struktur halaman aplikasi |
| ![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white) | Tampilan dan tata letak |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | Logika monitoring dan simulasi |
| ![LocalStorage](https://img.shields.io/badge/LocalStorage-7C3AED?style=flat-square) | Penyimpanan data lokal |
| ![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=github&logoColor=white) | Hosting aplikasi web |

</div>

## ◈ 06 — Catatan Implementasi

Smart Parking Digital Twin merupakan sistem simulasi parkir berbasis web dan belum menggunakan sensor IoT fisik. Sistem menyediakan sepuluh slot parkir, yaitu P01–P05 pada Zona A dan P06–P10 pada Zona B.

Data perubahan status slot dan riwayat aktivitas disimpan menggunakan LocalStorage. Oleh karena itu, penyimpanan masih bergantung pada browser dan perangkat yang digunakan serta belum tersinkronisasi otomatis dengan perangkat lain.

## ◈ 07 — Kesimpulan

Berdasarkan Deployment Diagram, Smart Parking Digital Twin dapat dijalankan melalui web browser dengan memanfaatkan web hosting sebagai tempat penyediaan berkas aplikasi. Proses monitoring dan simulasi dikelola oleh JavaScript, sedangkan LocalStorage digunakan untuk menyimpan perubahan data parkir. Rancangan ini memungkinkan sistem berjalan secara sederhana tanpa membutuhkan perangkat sensor parkir fisik maupun database server khusus.

---


<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:080F1E,45:123B66,100:312E81&height=120&section=footer&text=SMART%20PARKING%20DIGITAL%20TWIN&fontSize=20&fontColor=FFFFFF&animation=fadeIn" width="100%"/>

**KELOMPOK 08 · REKAYASA PERANGKAT LUNAK**

<sub>SYSTEM ANALYSIS & DESIGN — SPRINT 02</sub>

</div>

