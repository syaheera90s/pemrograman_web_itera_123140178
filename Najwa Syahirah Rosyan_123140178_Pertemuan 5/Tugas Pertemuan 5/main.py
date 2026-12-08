"""
Modul main.py
Skrip utama untuk menguji seluruh fungsionalitas Sistem Manajemen Perpustakaan Sederhana.
"""

from library_item import Book, Magazine
from library import Library


def main() -> None:
    # 1. Inisialisasi objek perpustakaan
    perpus = Library("Perpustakaan Teknik Informatika ITERA")

    # 2. Menambahkan beberapa buku dan majalah
    print("=== Menambahkan Koleksi ===")
    b1 = Book("B001", "Clean Code", 2008, "Robert C. Martin", 464)
    b2 = Book("B002", "Python Crash Course", 2019, "Eric Matthes", 544)
    m1 = Magazine("M001", "National Geographic Indonesia", 2025, "Edisi Maret", "Kompas Gramedia")
    m2 = Magazine("M002", "Tempo Teknologi", 2026, "Edisi Khusus AI", "Tempo Media")

    perpus.tambah_item(b1)
    perpus.tambah_item(b2)
    perpus.tambah_item(m1)
    perpus.tambah_item(m2)

    # 3. Menampilkan daftar item yang tersedia
    perpus.tampilkan_item_tersedia()

    # 4. Mendemonstrasikan peminjaman dan perubahan status ketersediaan
    print("\n=== Simulasi Peminjaman ===")
    perpus.pinjam_item("B001")
    perpus.pinjam_item("M002")

    # Menampilkan ulang item yang masih tersedia setelah peminjaman
    perpus.tampilkan_item_tersedia()

    # 5. Mencari item berdasarkan judul atau ID
    print("\n=== Pencarian Item (kata kunci: 'Python') ===")
    hasil_judul = perpus.cari_item("Python")
    for item in hasil_judul:
        print("Ditemukan:", item.get_detail())

    print("\n=== Pencarian Item (kata kunci ID: 'M001') ===")
    hasil_id = perpus.cari_item("M001")
    for item in hasil_id:
        print("Ditemukan:", item.get_detail())

    # 6. Simulasi pengembalian dan perhitungan denda (Polymorphism hitung_denda)
    print("\n=== Simulasi Pengembalian & Denda ===")
    perpus.kembalikan_item("B001", hari_terlambat=3)  # Buku: 3 x Rp2.000 = Rp6.000
    perpus.kembalikan_item("M002", hari_terlambat=2)  # Majalah: 2 x Rp1.000 = Rp2.000

    # Menampilkan seluruh koleksi di akhir
    perpus.tampilkan_semua_item()


if __name__ == "__main__":
    main()
