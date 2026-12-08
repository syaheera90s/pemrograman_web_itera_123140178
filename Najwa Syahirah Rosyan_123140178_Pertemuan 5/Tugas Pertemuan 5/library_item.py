"""
Modul library_item.py
Berisi abstract class LibraryItem(ABC) beserta subclass Book dan Magazine.
Menerapkan konsep Abstract Class, Inheritance, Encapsulation, Property Decorator, dan Polymorphism.
"""

from abc import ABC, abstractmethod


class LibraryItem(ABC):
    """
    Abstract base class untuk seluruh item yang ada di perpustakaan.
    Setiap subclass wajib mengimplementasikan method get_detail() dan hitung_denda().
    """

    def __init__(self, id_item: str, judul: str, tahun_terbit: int):
        self._id_item = id_item          # Protected attribute
        self._judul = judul              # Protected attribute
        self._tahun_terbit = tahun_terbit
        self.__is_dipinjam = False       # Private attribute (Encapsulation)

    @property
    def id_item(self) -> str:
        """Getter untuk ID item."""
        return self._id_item

    @property
    def judul(self) -> str:
        """Getter untuk judul item."""
        return self._judul

    @property
    def is_dipinjam(self) -> bool:
        """Property decorator untuk membaca status peminjaman item."""
        return self.__is_dipinjam

    @is_dipinjam.setter
    def is_dipinjam(self, status: bool) -> None:
        """Setter dengan validasi tipe boolean untuk mengubah status peminjaman."""
        if not isinstance(status, bool):
            raise ValueError("Status peminjaman harus berupa boolean (True/False).")
        self.__is_dipinjam = status

    @abstractmethod
    def get_detail(self) -> str:
        """Mengembalikan string detail lengkap item (wajib di-override subclass)."""
        pass

    @abstractmethod
    def hitung_denda(self, hari_terlambat: int) -> int:
        """Menghitung total denda keterlambatan pengembalian item."""
        pass


class Book(LibraryItem):
    """Subclass dari LibraryItem yang merepresentasikan koleksi Buku."""

    TARIF_DENDA_PER_HARI = 2000

    def __init__(self, id_item: str, judul: str, tahun_terbit: int, penulis: str, jumlah_halaman: int):
        super().__init__(id_item, judul, tahun_terbit)
        self._penulis = penulis
        self._jumlah_halaman = jumlah_halaman

    def get_detail(self) -> str:
        """Implementasi polymorphism get_detail khusus untuk Buku."""
        status = "Dipinjam" if self.is_dipinjam else "Tersedia"
        return (
            f"[Buku] {self.id_item} | {self.judul} ({self._tahun_terbit}) "
            f"- Penulis: {self._penulis}, {self._jumlah_halaman} hal | Status: {status}"
        )

    def hitung_denda(self, hari_terlambat: int) -> int:
        """Menghitung denda buku sebesar Rp2.000 per hari keterlambatan."""
        if hari_terlambat <= 0:
            return 0
        return hari_terlambat * self.TARIF_DENDA_PER_HARI


class Magazine(LibraryItem):
    """Subclass dari LibraryItem yang merepresentasikan koleksi Majalah."""

    TARIF_DENDA_PER_HARI = 1000

    def __init__(self, id_item: str, judul: str, tahun_terbit: int, edisi: str, penerbit: str):
        super().__init__(id_item, judul, tahun_terbit)
        self._edisi = edisi
        self._penerbit = penerbit

    def get_detail(self) -> str:
        """Implementasi polymorphism get_detail khusus untuk Majalah."""
        status = "Dipinjam" if self.is_dipinjam else "Tersedia"
        return (
            f"[Majalah] {self.id_item} | {self.judul} ({self._tahun_terbit}) "
            f"- Edisi: {self._edisi}, Penerbit: {self._penerbit} | Status: {status}"
        )

    def hitung_denda(self, hari_terlambat: int) -> int:
        """Menghitung denda majalah sebesar Rp1.000 per hari keterlambatan."""
        if hari_terlambat <= 0:
            return 0
        return hari_terlambat * self.TARIF_DENDA_PER_HARI
