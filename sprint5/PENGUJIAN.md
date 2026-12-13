# BLACK BOX DAN WHITE BOX TESTING
## Aplikasi Smart Parking Digital Twin

# 1. BLACK BOX TESTING

Black Box Testing merupakan metode pengujian perangkat lunak yang berfokus pada fungsi aplikasi berdasarkan input dan output tanpa memeriksa struktur kode program di dalamnya.

Pengujian dilakukan untuk memastikan setiap fitur pada aplikasi Smart Parking Digital Twin berjalan sesuai dengan hasil yang diharapkan.

### 1.1 Tabel Pengujian Black Box

| No. | Fitur | Skenario / Input | Hasil yang Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|---|
| 1 | Login Admin | Username admin dan password admin123 | Berhasil masuk sebagai Admin | Isi setelah diuji | Belum diuji |
| 2 | Login Petugas | Username petugas dan password petugas123 | Berhasil masuk sebagai Petugas | Isi setelah diuji | Belum diuji |
| 3 | Login Pengguna | Username pengguna dan password pengguna123 | Berhasil masuk sebagai Pengguna | Isi setelah diuji | Belum diuji |
| 4 | Login | Memasukkan password yang salah | Sistem menolak login dan menampilkan pesan kesalahan | Isi setelah diuji | Belum diuji |
| 5 | Dashboard | Membuka halaman Dashboard | Ringkasan kondisi parkir ditampilkan | Isi setelah diuji | Belum diuji |
| 6 | Peta Parkir | Membuka menu Peta Parkir | Denah slot P01 sampai P10 ditampilkan | Isi setelah diuji | Belum diuji |
| 7 | Detail Slot | Memilih salah satu slot parkir | Informasi slot ditampilkan | Isi setelah diuji | Belum diuji |
| 8 | Booking | Pengguna memilih slot yang tersedia | Slot berhasil dipesan sesuai proses aplikasi | Isi setelah diuji | Belum diuji |
| 9 | Booking | Pengguna memilih slot yang sudah terisi | Sistem menolak pemilihan slot | Isi setelah diuji | Belum diuji |
| 10 | Kendaraan Masuk | Admin atau Petugas menjalankan simulasi masuk | Kendaraan masuk dan status slot menjadi terisi | Isi setelah diuji | Belum diuji |
| 11 | Kendaraan Keluar | Admin atau Petugas menjalankan simulasi keluar | Kendaraan keluar dan slot kembali tersedia | Isi setelah diuji | Belum diuji |
| 12 | Maintenance | Admin menonaktifkan slot tersedia | Status slot berubah menjadi Tidak Aktif | Isi setelah diuji | Belum diuji |
| 13 | Maintenance | Admin mengaktifkan kembali slot nonaktif | Status slot berubah menjadi Tersedia | Isi setelah diuji | Belum diuji |
| 14 | Hak Akses | Pengguna atau Petugas mencoba mengakses maintenance | Sistem menolak akses maintenance | Isi setelah diuji | Belum diuji |
| 15 | Riwayat | Membuka menu Riwayat sebagai Admin | Riwayat aktivitas ditampilkan | Isi setelah diuji | Belum diuji |
| 16 | Penyimpanan Data | Memuat ulang halaman setelah perubahan data | Data tersimpan melalui LocalStorage | Isi setelah diuji | Belum diuji |
| 17 | Auto-Sim | Mengaktifkan dan menonaktifkan Auto-Sim | Simulasi berjalan dan berhenti sesuai tindakan | Isi setelah diuji | Belum diuji |

**Catatan:** Kolom hasil aktual dan status diisi berdasarkan pengujian langsung pada aplikasi. Jangan mengubah status menjadi Berhasil sebelum skenario benar-benar dijalankan.

---

# 2. WHITE BOX TESTING

White Box Testing merupakan metode pengujian perangkat lunak dengan memeriksa struktur internal dan alur logika kode program.

Teknik yang digunakan adalah **Basis Path Testing**. Fungsi yang diuji adalah `toggleMaintenance(slotId)` pada file `app.js`.

Fungsi ini dipilih karena memiliki beberapa percabangan yang menentukan apakah slot parkir dapat dinonaktifkan atau diaktifkan kembali.

## 2.1 Kode Program yang Diuji

Kode berikut merupakan fungsi `toggleMaintenance(slotId)` dari aplikasi Smart Parking Digital Twin.

```javascript
function toggleMaintenance(slotId) {
    if (movementInProgress) {
        showToast("Tunggu sampai pergerakan kendaraan selesai.", "warn");
        return false;
    }

    if (!ACTOR_META[state.actor].canMaintenance) {
        showToast("Hanya Admin yang dapat mengubah status Tidak Aktif.", "warn");
        return false;
    }

    const slot = state.slots.find((s) => s.id === slotId);
    if (!slot) return false;

    if (slot.status === "occupied") {
        showToast(`Keluarkan kendaraan di ${slot.id} terlebih dahulu sebelum menonaktifkan slot.`, "warn");
        return false;
    }

    const becomingInactive = slot.status !== "inactive";
    slot.status = becomingInactive ? "inactive" : "available";
    slot.updatedAt = Date.now();

    state.lastUpdatedSlotId = slot.id;
    recordTrendPoint();

    addHistory(
        slot.id,
        becomingInactive ? "NONAKTIF" : "AKTIF",
        becomingInactive
            ? `Slot ${slot.id} dinonaktifkan (maintenance)`
            : `Slot ${slot.id} diaktifkan kembali`
    );

    saveState();
    renderAll();
    playSfx("click");

    showToast(
        becomingInactive
            ? `Slot ${slot.id} diatur ke Tidak Aktif.`
            : `Slot ${slot.id} kembali Tersedia.`,
        "warn"
    );

    return true;
}
```

## 2.2 Flowgraph

Flowgraph menggambarkan alur proses fungsi `toggleMaintenance(slotId)`, mulai dari pemeriksaan pergerakan kendaraan, hak akses Admin, keberadaan slot, hingga perubahan status slot parkir.

```mermaid
flowchart TD
    A([1. Mulai]) --> B{2. Kendaraan sedang bergerak?}
    B -- Ya --> C[3. Tampilkan pesan tunggu]
    C --> Z([12. Selesai])
    B -- Tidak --> D{4. Admin memiliki hak maintenance?}
    D -- Tidak --> E[5. Tampilkan akses ditolak]
    E --> Z
    D -- Ya --> F[6. Cari slot berdasarkan ID]
    F --> G{7. Slot ditemukan?}
    G -- Tidak --> Z
    G -- Ya --> H{8. Status slot occupied?}
    H -- Ya --> I[9. Tampilkan pesan keluarkan kendaraan]
    I --> Z
    H -- Tidak --> J[10. Ubah status slot]
    J --> K[11. Simpan data, riwayat, dan render ulang]
    K --> Z
```

## 2.3 Keterangan Node dan Percabangan

| Node | Keterangan |
|---|---|
| 1 | Mulai fungsi |
| 2 | Memeriksa apakah kendaraan sedang bergerak |
| 3 | Menampilkan pesan tunggu dan menghentikan fungsi |
| 4 | Memeriksa hak akses maintenance Admin |
| 5 | Menampilkan pesan akses ditolak |
| 6 | Mencari slot berdasarkan ID |
| 7 | Memeriksa apakah slot ditemukan |
| 8 | Memeriksa apakah status slot sedang occupied |
| 9 | Menampilkan pesan agar kendaraan dikeluarkan |
| 10 | Mengubah status slot menjadi inactive atau available |
| 11 | Memperbarui waktu, riwayat, penyimpanan, dan tampilan |
| 12 | Selesai |

## 2.4 Cyclomatic Complexity

Cyclomatic Complexity digunakan untuk menghitung jumlah jalur independen pada suatu fungsi program.

Rumus:

**V(G) = P + 1**

Keterangan:
- V(G) = Cyclomatic Complexity.
- P = Jumlah predicate atau kondisi keputusan.

Pada fungsi `toggleMaintenance(slotId)` terdapat empat kondisi keputusan:

1. `movementInProgress`
2. `canMaintenance`
3. Slot ditemukan atau tidak.
4. `slot.status === "occupied"`

Perhitungan:

```text
V(G) = P + 1
V(G) = 4 + 1
V(G) = 5
```

Dengan demikian, nilai Cyclomatic Complexity adalah **5**, yang berarti terdapat lima jalur independen untuk pengujian Basis Path.

## 2.5 Basis Path dan Kasus Uji

| Jalur | Kondisi | Data / Kondisi Uji | Hasil yang Diharapkan |
|---|---|---|---|
| 1 | Kendaraan sedang bergerak | `movementInProgress = true` | Pesan tunggu tampil dan fungsi mengembalikan false |
| 2 | Aktor bukan Admin | `canMaintenance = false` | Akses ditolak dan fungsi mengembalikan false |
| 3 | Slot tidak ditemukan | Admin, menggunakan slotId yang tidak dikenal | Fungsi mengembalikan false tanpa mengubah data |
| 4 | Slot sedang terisi | Admin, slot berstatus `occupied` | Pesan agar kendaraan dikeluarkan dan fungsi mengembalikan false |
| 5a | Slot tersedia | Admin, slot berstatus `available` | Status berubah menjadi `inactive`, data disimpan |
| 5b | Slot nonaktif | Admin, slot berstatus `inactive` | Status berubah menjadi `available`, data disimpan |

## 2.6 Tabel Pelaksanaan White Box

| Jalur | Data Uji | Hasil yang Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| 1 | Kendaraan sedang bergerak | Pesan tunggu tampil | Isi setelah diuji | Belum diuji |
| 2 | Aktor Petugas atau Pengguna | Pesan akses ditolak | Isi setelah diuji | Belum diuji |
| 3 | Admin, slotId tidak dikenal | Fungsi berhenti tanpa perubahan data | Isi setelah diuji | Belum diuji |
| 4 | Admin, slot berstatus occupied | Pesan keluarkan kendaraan | Isi setelah diuji | Belum diuji |
| 5a | Admin, slot available | Status berubah menjadi inactive | Isi setelah diuji | Belum diuji |
| 5b | Admin, slot inactive | Status berubah menjadi available | Isi setelah diuji | Belum diuji |

---

# 3. PERBANDINGAN BLACK BOX DAN WHITE BOX

| Aspek | Black Box Testing | White Box Testing |
|---|---|---|
| Fokus | Fungsi aplikasi dan hasil yang terlihat | Struktur logika kode program |
| Dasar Pengujian | Input dan output aplikasi | Kode sumber JavaScript |
| Contoh pada Proyek | Login, booking, kendaraan masuk dan keluar | `toggleMaintenance(slotId)` |
| Teknik | Pengujian fungsional | Basis Path Testing |
| Tujuan | Memastikan fitur berjalan sesuai kebutuhan | Memastikan jalur logika program tercakup |

# 4. KESIMPULAN

Black Box Testing digunakan untuk menguji fungsi-fungsi aplikasi Smart Parking Digital Twin dari sisi pengguna, seperti login, dashboard, peta parkir, booking, simulasi kendaraan masuk dan keluar, maintenance, riwayat, serta penyimpanan data.

White Box Testing dilakukan pada fungsi `toggleMaintenance(slotId)` dengan menggunakan teknik Basis Path Testing. Berdasarkan empat kondisi keputusan, diperoleh nilai Cyclomatic Complexity sebesar 5 sehingga terdapat lima jalur independen yang perlu diuji.

Kedua metode pengujian tersebut digunakan untuk membantu memastikan aplikasi Smart Parking Digital Twin berjalan sesuai dengan fungsi dan logika program yang telah dibuat.
