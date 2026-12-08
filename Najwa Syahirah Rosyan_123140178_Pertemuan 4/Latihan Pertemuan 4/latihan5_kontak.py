"""Latihan Mandiri 5: Katalog Kontak Sederhana."""

kontak = {
    "Najwa": "081234567890",
    "Budi": "082345678901",
    "Siti": "083456789012",
}


def tambah_kontak(nama: str, nomor: str) -> None:
    """Menambahkan kontak baru ke dalam dictionary."""
    kontak[nama] = nomor
    print(f"Kontak '{nama}' berhasil ditambahkan.")


def cari_kontak(nama: str) -> None:
    """Mencari nomor telepon berdasarkan nama menggunakan .get()."""
    nomor = kontak.get(nama, "Kontak tidak ditemukan.")
    print(f"Hasil pencarian '{nama}': {nomor}")


def tampilkan_kontak() -> None:
    """Menampilkan seluruh kontak yang tersimpan."""
    print("\n=== Daftar Kontak ===")
    for nama, nomor in kontak.items():
        print(f"- {nama}: {nomor}")


if __name__ == "__main__":
    tampilkan_kontak()
    print()
    tambah_kontak("Andi", "085678901234")
    cari_kontak("Najwa")
    cari_kontak("Rina")
    tampilkan_kontak()
