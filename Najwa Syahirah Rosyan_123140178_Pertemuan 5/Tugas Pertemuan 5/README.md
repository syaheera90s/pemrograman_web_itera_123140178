# Sistem Manajemen Perpustakaan Sederhana (Python OOP)

## Identitas Mahasiswa
**Nama Lengkap:** Najwa Syahirah Rosyan
**NIM:** 123140178
- **Mata Kuliah**: Praktikum Pengembangan Aplikasi Web (PAW)
- **Pertemuan**:  05 - Python OOP
- **Repository**: `pemrograman_web_itera_123140178`

## Deskripsi Program
Program ini merupakan sistem manajemen perpustakaan sederhana berbasis **Object-Oriented Programming (OOP)** menggunakan Python. Sistem ini mengelola koleksi item perpustakaan berupa **Buku** dan **Majalah**, mendukung penambahan item, penampilan katalog item yang tersedia, pencarian item berdasarkan judul atau ID, serta simulasi peminjaman dan pengembalian beserta perhitungan denda keterlambatan.

### Penerapan 4 Pilar OOP
1. **Abstract Class & Inheritance (`library_item.py`):**
   - `LibraryItem(ABC)` berperan sebagai *abstract base class* yang mendefinisikan kontrak method `get_detail()` dan `hitung_denda(hari_terlambat)`.
   - `Book` dan `Magazine` mewarisi `LibraryItem` dan mengimplementasikan kedua *abstract method* tersebut.
2. **Encapsulation (`library_item.py`, `library.py`):**
   - Atribut sensitif dilindungi menggunakan *access modifier*, seperti `__is_dipinjam` pada `LibraryItem` dan `__koleksi` pada `Library`, serta `_id_item`, `_judul`, `_tahun_terbit`.
   - Akses dan validasi status peminjaman dilakukan melalui `@property` (`is_dipinjam`) dan `@is_dipinjam.setter`.
3. **Polymorphism (`library_item.py`, `library.py`):**
   - Method `get_detail()` dan `hitung_denda()` memiliki perilaku berbeda pada `Book` (denda Rp2.000/hari) dan `Magazine` (denda Rp1.000/hari), namun dipanggil secara seragam oleh `Library`.

## Panduan Menjalankan Program
Pastikan Python 3 sudah terpasang, lalu jalankan perintah berikut di terminal dari dalam folder `Tugas Pertemuan 5`:

```bash
python main.py
```

## Screenshot Output
<img width="1074" height="721" alt="image" src="https://github.com/user-attachments/assets/e7486aff-3a94-475d-99bd-13189c7c6899" />
<img width="1084" height="613" alt="image" src="https://github.com/user-attachments/assets/66d42903-e7ed-43fa-b81e-ef3e11e85841" />


