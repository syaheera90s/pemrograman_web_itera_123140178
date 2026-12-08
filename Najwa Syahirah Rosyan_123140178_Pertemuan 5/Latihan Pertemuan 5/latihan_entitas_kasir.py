"""
Latihan Mandiri 1: Pemodelan Entitas Sistem Kasir Toko
=====================================================
Identifikasi entitas nyata untuk sebuah toko online:
1. Produk
   - Atribut data:
     1) id_produk (str): Kode unik produk
     2) nama (str): Nama produk
     3) harga (int/float): Harga satuan produk
     4) stok (int): Jumlah stok tersedia
   - Metode perilaku:
     1) kurangi_stok(jumlah): Mengurangi stok saat produk dibeli
     2) tampilkan_info(): Menampilkan informasi ringkas produk

2. Keranjang
   - Atribut data:
     1) id_keranjang (str): Kode unik keranjang
     2) daftar_item (dict): Menyimpan pasangan produk dan jumlahnya
     3) total_harga (int/float): Total nilai belanja di keranjang
   - Metode perilaku:
     1) tambah_produk(produk, jumlah): Menambahkan produk ke keranjang
     2) hitung_total(): Menghitung total harga seluruh item

3. Pengguna
   - Atribut data:
     1) id_pengguna (str): Kode unik pengguna
     2) nama (str): Nama lengkap pengguna
     3) email (str): Alamat email pengguna
   - Metode perilaku:
     1) checkout(keranjang): Melakukan proses pembelian dari keranjang
     2) lihat_profil(): Menampilkan data profil pengguna
"""


class Produk:
    """Merepresentasikan produk yang dijual di toko online."""

    def __init__(self, id_produk: str, nama: str, harga: int, stok: int):
        self.id_produk = id_produk
        self.nama = nama
        self.harga = harga
        self.stok = stok

    def kurangi_stok(self, jumlah: int) -> bool:
        """Mengurangi stok produk jika mencukupi."""
        if jumlah <= 0 or jumlah > self.stok:
            return False
        self.stok -= jumlah
        return True

    def tampilkan_info(self) -> str:
        """Mengembalikan informasi ringkas produk."""
        return f"[{self.id_produk}] {self.nama} - Rp{self.harga:,} (Stok: {self.stok})"


class Keranjang:
    """Merepresentasikan keranjang belanja pengguna."""

    def __init__(self, id_keranjang: str):
        self.id_keranjang = id_keranjang
        self.daftar_item: list[tuple[Produk, int]] = []
        self.total_harga: int = 0

    def tambah_produk(self, produk: Produk, jumlah: int) -> None:
        """Menambahkan produk ke dalam keranjang jika stok tersedia."""
        if produk.kurangi_stok(jumlah):
            self.daftar_item.append((produk, jumlah))
            self.hitung_total()
            print(f"Berhasil menambahkan {jumlah}x {produk.nama} ke keranjang.")
        else:
            print(f"Stok {produk.nama} tidak mencukupi.")

    def hitung_total(self) -> int:
        """Menghitung ulang total harga seluruh item di keranjang."""
        self.total_harga = sum(p.harga * qty for p, qty in self.daftar_item)
        return self.total_harga


class Pengguna:
    """Merepresentasikan pengguna/pembeli toko online."""

    def __init__(self, id_pengguna: str, nama: str, email: str):
        self.id_pengguna = id_pengguna
        self.nama = nama
        self.email = email

    def checkout(self, keranjang: Keranjang) -> None:
        """Memproses checkout dari keranjang belanja."""
        total = keranjang.hitung_total()
        print(f"Checkout oleh {self.nama} ({self.email}) berhasil. Total: Rp{total:,}")

    def lihat_profil(self) -> str:
        """Menampilkan informasi profil pengguna."""
        return f"Pengguna: {self.nama} | Email: {self.email} (ID: {self.id_pengguna})"


if __name__ == "__main__":
    p1 = Produk("P01", "Keyboard Mekanikal", 450000, 10)
    p2 = Produk("P02", "Mouse Wireless", 200000, 5)
    print(p1.tampilkan_info())
    print(p2.tampilkan_info())

    user = Pengguna("U01", "Najwa Syahirah Rosyan", "najwa@example.com")
    print(user.lihat_profil())

    cart = Keranjang("K01")
    cart.tambah_produk(p1, 1)
    cart.tambah_produk(p2, 2)
    user.checkout(cart)
