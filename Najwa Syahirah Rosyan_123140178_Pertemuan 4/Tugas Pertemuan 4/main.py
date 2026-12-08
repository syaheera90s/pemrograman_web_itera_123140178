"""Tugas 3B: Program Utama Pengujian Modul math_operations."""

# Cara impor 1: mengimpor seluruh modul
import math_operations

# Cara impor 2: mengimpor fungsi dan konstanta tertentu secara langsung
from math_operations import (
    PI,
    celsius_ke_fahrenheit,
    celsius_ke_kelvin,
    keliling_lingkaran,
    luas_lingkaran,
)


def main() -> None:
    """Fungsi utama untuk menguji seluruh fungsi pada modul math_operations."""
    print("=== Pengujian Modul math_operations ===")
    print(f"Konstanta PI = {PI}\n")

    # 1. Persegi (menggunakan cara impor 1: math_operations.<fungsi>)
    sisi = 5
    print(f"[Persegi] Sisi = {sisi}")
    print(f"  Luas     : {math_operations.luas_persegi(sisi):.2f}")
    print(f"  Keliling : {math_operations.keliling_persegi(sisi):.2f}\n")

    # 2. Persegi Panjang (menggunakan cara impor 1: math_operations.<fungsi>)
    panjang, lebar = 10, 4
    print(f"[Persegi Panjang] Panjang = {panjang}, Lebar = {lebar}")
    print(
        f"  Luas     : "
        f"{math_operations.luas_persegi_panjang(panjang, lebar):.2f}"
    )
    print(
        f"  Keliling : "
        f"{math_operations.keliling_persegi_panjang(panjang, lebar):.2f}\n"
    )

    # 3. Lingkaran (menggunakan cara impor 2: langsung memanggil fungsi)
    jari_jari = 7
    print(f"[Lingkaran] Jari-jari = {jari_jari}")
    print(f"  Luas     : {luas_lingkaran(jari_jari):.2f}")
    print(f"  Keliling : {keliling_lingkaran(jari_jari):.2f}\n")

    # 4. Konversi Suhu (menggunakan cara impor 2: langsung memanggil fungsi)
    suhu_c = 36.5
    print(f"[Konversi Suhu] Suhu = {suhu_c} °C")
    print(f"  Fahrenheit : {celsius_ke_fahrenheit(suhu_c):.2f} °F")
    print(f"  Kelvin     : {celsius_ke_kelvin(suhu_c):.2f} K")


if __name__ == "__main__":
    main()
