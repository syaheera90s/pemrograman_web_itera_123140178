"""
Modul library.py
Berisi class Library untuk menyimpan dan mengelola koleksi item perpustakaan.
"""

from library_item import LibraryItem


class Library:
    """
    Class pengelola perpustakaan.
    Menyimpan daftar item dalam atribut private __koleksi (Encapsulation).
    """

    def __init__(self, nama_perpustakaan: str):
        self.nama_perpustakaan = nama_perpustakaan
        self.__koleksi: list[LibraryItem] = []  # Private attribute

    def tambah_item(self, item: LibraryItem) -> None:
        """Menambahkan item baru ke dalam koleksi perpustakaan."""
        if not isinstance(item, LibraryItem):
            raise TypeError("Item harus merupakan turunan dari LibraryItem.")
        self.__koleksi.append(item)
        print(f"[+] Item '{item.judul}' (ID: {item.id_item}) berhasil ditambahkan.")

    def tampilkan_item_tersedia(self) -> None:
        """Menampilkan seluruh item yang saat ini berstatus tersedia (tidak dipinjam)."""
        print(f"\n=== Katalog Item Tersedia di {self.nama_perpustakaan} ===")
        tersedia = [item for item in self.__koleksi if not item.is_dipinjam]
        if not tersedia:
            print("Tidak ada item yang tersedia saat ini.")
            return
        for idx, item in enumerate(tersedia, start=1):
            print(f"{idx}. {item.get_detail()}")

    def tampilkan_semua_item(self) -> None:
        """Menampilkan seluruh koleksi item perpustakaan beserta statusnya."""
        print(f"\n=== Seluruh Koleksi {self.nama_perpustakaan} ===")
        if not self.__koleksi:
            print("Koleksi masih kosong.")
            return
        for idx, item in enumerate(self.__koleksi, start=1):
            print(f"{idx}. {item.get_detail()}")

    def cari_item(self, kata_kunci: str) -> list[LibraryItem]:
        """
        Mencari item berdasarkan ID (persis/case-insensitive) atau judul (substring).
        Mengembalikan list LibraryItem yang cocok.
        """
        kata = kata_kunci.strip().lower()
        hasil = [
            item
            for item in self.__koleksi
            if kata == item.id_item.lower() or kata in item.judul.lower()
        ]
        return hasil

    def pinjam_item(self, id_item: str) -> None:
        """Mengubah status item menjadi dipinjam berdasarkan ID."""
        for item in self.__koleksi:
            if item.id_item.lower() == id_item.strip().lower():
                if item.is_dipinjam:
                    print(f"[!] '{item.judul}' sedang dipinjam.")
                else:
                    item.is_dipinjam = True
                    print(f"[v] Berhasil meminjam '{item.judul}'.")
                return
        print(f"[x] Item dengan ID '{id_item}' tidak ditemukan.")

    def kembalikan_item(self, id_item: str, hari_terlambat: int = 0) -> None:
        """Mengembalikan item dan menghitung denda jika terlambat."""
        for item in self.__koleksi:
            if item.id_item.lower() == id_item.strip().lower():
                if not item.is_dipinjam:
                    print(f"[!] '{item.judul}' tidak sedang dalam status dipinjam.")
                    return
                item.is_dipinjam = False
                denda = item.hitung_denda(hari_terlambat)
                if denda > 0:
                    print(
                        f"[v] '{item.judul}' dikembalikan terlambat {hari_terlambat} hari. "
                        f"Denda: Rp{denda:,}"
                    )
                else:
                    print(f"[v] '{item.judul}' berhasil dikembalikan tepat waktu.")
                return
        print(f"[x] Item dengan ID '{id_item}' tidak ditemukan.")
