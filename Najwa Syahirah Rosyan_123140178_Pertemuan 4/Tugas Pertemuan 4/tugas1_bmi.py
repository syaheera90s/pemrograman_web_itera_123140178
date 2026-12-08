"""Tugas 1: Program Penghitung BMI (Body Mass Index) Sederhana."""


def hitung_bmi(berat: float, tinggi: float) -> float:
    """Menghitung nilai Body Mass Index (BMI).

    Args:
        berat (float): Berat badan dalam kilogram (kg).
        tinggi (float): Tinggi badan dalam meter (m).

    Returns:
        float: Nilai BMI hasil perhitungan.
    """
    return berat / (tinggi * tinggi)


def tentukan_kategori_bmi(bmi: float) -> str:
    """Menentukan kategori status berat badan berdasarkan nilai BMI.

    Args:
        bmi (float): Nilai BMI yang telah dihitung.

    Returns:
        str: Kategori status berat badan.
    """
    if bmi < 18.5:
        return "Berat badan kurang"
    elif 18.5 <= bmi < 25:
        return "Berat badan normal"
    elif 25 <= bmi < 30:
        return "Berat badan berlebih"
    else:
        return "Obesitas"


def main() -> None:
    """Fungsi utama untuk menjalankan program penghitung BMI."""
    print("=== Program Penghitung BMI (Body Mass Index) ===")
    berat_badan = float(input("Masukkan berat badan (kg): "))
    tinggi_badan = float(input("Masukkan tinggi badan (m) : "))

    nilai_bmi = hitung_bmi(berat_badan, tinggi_badan)
    kategori = tentukan_kategori_bmi(nilai_bmi)

    print("\n--- Hasil Perhitungan BMI ---")
    print(f"Berat Badan  : {berat_badan:.2f} kg")
    print(f"Tinggi Badan : {tinggi_badan:.2f} m")
    print(f"Nilai BMI    : {nilai_bmi:.2f}")
    print(f"Kategori     : {kategori}")


if __name__ == "__main__":
    main()
