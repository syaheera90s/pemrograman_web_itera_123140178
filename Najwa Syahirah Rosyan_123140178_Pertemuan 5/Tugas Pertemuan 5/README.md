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
*(screenshot)*

```text
=== Menambahkan Koleksi ===
[+] Item 'Clean Code' (ID: B001) berhasil ditambahkan.
[+] Item 'Python Crash Course' (ID: B002) berhasil ditambahkan.
[+] Item 'National Geographic Indonesia' (ID: M001) berhasil ditambahkan.
[+] Item 'Tempo Teknologi' (ID: M002) berhasil ditambahkan.

=== Katalog Item Tersedia di Perpustakaan Teknik Informatika ITERA ===
1. [Buku] B001 | Clean Code (2008) - Penulis: Robert C. Martin, 464 hal | Status: Tersedia
2. [Buku] B002 | Python Crash Course (2019) - Penulis: Eric Matthes, 544 hal | Status: Tersedia
3. [Majalah] M001 | National Geographic Indonesia (2025) - Edisi: Edisi Maret, Penerbit: Kompas Gramedia | Status: Tersedia
4. [Majalah] M002 | Tempo Teknologi (2026) - Edisi: Edisi Khusus AI, Penerbit: Tempo Media | Status: Tersedia
```
