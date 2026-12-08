# Personal Dashboard Mahasiswa — Tugas Praktikum Pertemuan 02

- **Nama**: Najwa Syahirah Rosyan
- **NIM**: 123140178
- **Mata Kuliah**: Praktikum Pengembangan Aplikasi Web (PAW)
- **Pertemuan**: 02 — JavaScript Next Gen (ES6+)
- **Repository**: `pemrograman_web_itera_123140178`

---

## Deskripsi Aplikasi & Fitur

**Personal Dashboard Mahasiswa** adalah aplikasi web interaktif untuk membantu mahasiswa mengelola agenda harian (tugas kuliah, jadwal kuliah, catatan cepat, dan kegiatan organisasi) yang terintegrasi dengan data real-time dari API publik.

### Fitur Utama
1. **CRUD Agenda & Catatan**:
   - Menambah tugas, jadwal, atau catatan baru lengkap dengan kategori, prioritas, tenggat, dan deskripsi.
   - Mengedit item melalui modal edit.
   - Menandai item selesai/aktif dengan *checkbox* dan menghapus item satuan maupun seluruh item yang sudah selesai.
2. **Penyimpanan Lokal (`localStorage`)**:
   - Seluruh data otomatis tersimpan di `localStorage` (`paw_p2_dashboard_tasks_123140178`) sehingga tetap ada saat halaman dimuat ulang.
3. **Pencarian & Filter Real-time**:
   - Filter berdasarkan kata kunci, kategori (`Tugas Kuliah`, `Jadwal Kuliah`, `Catatan`, `Organisasi`), dan status (`Semua`, `Aktif`, `Selesai`).
4. **Integrasi API Publik Asinkron (`async/await`)**:
   - **Cuaca Kampus ITERA (Open-Meteo API)**: Menampilkan suhu, kondisi cuaca, dan kecepatan angin di sekitar ITERA Lampung Selatan.
   - **Inspirasi Harian (DummyJSON Quotes API)**: Menampilkan kutipan motivasi acak yang dapat diperbarui.
   - **Impor Contoh Tugas (JSONPlaceholder API)**: Mengimpor 5 contoh tugas awal ke daftar dashboard.
5. **Jam & Sapaan Dinamis**:
   - Menampilkan waktu real-time, tanggal format Indonesia, dan sapaan otomatis sesuai jam.

---

## Cara Menjalankan

1. Buka folder `Tugas Pertemuan 2` di **Visual Studio Code**.
2. Klik kanan file `index.html` lalu pilih **Open with Live Server** (wajib menggunakan Live Server karena aplikasi memakai `<script type="module">` yang akan diblokir CORS jika dibuka via `file://`).

---

## Screenshot Antarmuka Aplikasi
<img width="1915" height="1028" alt="screenshotsdashboard-preview" src="https://github.com/user-attachments/assets/5389c04e-d76c-4dd3-88a2-b7d1f40f279b" />

