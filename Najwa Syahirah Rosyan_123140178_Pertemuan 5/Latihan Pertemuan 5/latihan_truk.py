"""
Latihan Mandiri 3: Inheritance (Pewarisan)
Buatlah subclass Truk(Kendaraan) dengan atribut kapasitas_maksimal_ton dan muatan_saat_ini.
Buat method muat_barang(berat_ton) dan override method deskripsi().
"""


class Kendaraan:
    """Parent class untuk kendaraan."""

    def __init__(self, merk: str, tahun: int):
        self.merk = merk
        self.tahun = tahun

    def deskripsi(self) -> str:
        """Mengembalikan deskripsi umum kendaraan."""
        return f"Kendaraan {self.merk} keluaran tahun {self.tahun}"


class Truk(Kendaraan):
    """Subclass dari Kendaraan yang memiliki kapasitas muatan."""

    def __init__(self, merk: str, tahun: int, kapasitas_maksimal_ton: float):
        super().__init__(merk, tahun)
        self.kapasitas_maksimal_ton = kapasitas_maksimal_ton
        self.muatan_saat_ini: float = 0.0

    def muat_barang(self, berat_ton: float) -> None:
        """Memuat barang ke truk dengan validasi agar tidak melebihi kapasitas maksimal."""
        if berat_ton <= 0:
            print("Berat barang harus lebih dari 0 ton.")
            return
        if self.muatan_saat_ini + berat_ton > self.kapasitas_maksimal_ton:
            print(
                f"Gagal memuat {berat_ton} ton! "
                f"Melebihi kapasitas maksimal ({self.kapasitas_maksimal_ton} ton)."
            )
        else:
            self.muatan_saat_ini += berat_ton
            print(
                f"Berhasil memuat {berat_ton} ton. "
                f"Total muatan saat ini: {self.muatan_saat_ini} ton."
            )

    def deskripsi(self) -> str:
        """Override method deskripsi untuk menampilkan beban muatan saat ini."""
        return (
            f"Truk {self.merk} ({self.tahun}) | "
            f"Muatan: {self.muatan_saat_ini}/{self.kapasitas_maksimal_ton} ton"
        )


if __name__ == "__main__":
    truk1 = Truk("Hino Dutro", 2022, 10.0)
    print(truk1.deskripsi())
    truk1.muat_barang(4.5)
    truk1.muat_barang(7.0)  # Akan ditolak karena melebihi 10 ton
    truk1.muat_barang(3.0)
    print(truk1.deskripsi())
