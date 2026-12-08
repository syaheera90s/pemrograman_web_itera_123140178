"""Tugas 2: Program Pengelolaan Data Nilai Mahasiswa."""


def hitung_nilai_akhir(uts: float, uas: float, tugas: float) -> float:
    """Menghitung nilai akhir mahasiswa berdasarkan bobot persentase.

    Bobot: 30% UTS + 40% UAS + 30% Tugas.

    Args:
        uts (float): Nilai UTS mahasiswa.
        uas (float): Nilai UAS mahasiswa.
        tugas (float): Nilai Tugas mahasiswa.

    Returns:
        float: Nilai akhir mahasiswa.
    """
    return (0.30 * uts) + (0.40 * uas) + (0.30 * tugas)


def tentukan_grade(nilai_akhir: float) -> str:
    """Menentukan grade huruf (A-E) berdasarkan nilai akhir.

    Args:
        nilai_akhir (float): Nilai akhir mahasiswa.

    Returns:
        str: Grade huruf ('A', 'B', 'C', 'D', atau 'E').
    """
    if nilai_akhir >= 80:
        return "A"
    elif 70 <= nilai_akhir < 80:
        return "B"
    elif 60 <= nilai_akhir < 70:
        return "C"
    elif 50 <= nilai_akhir < 60:
        return "D"
    else:
        return "E"


def tampilkan_tabel_nilai(daftar_mahasiswa: list[dict]) -> None:
    """Menampilkan data nilai mahasiswa dalam format tabel rapi di terminal.

    Args:
        daftar_mahasiswa (list[dict]): List berisi dictionary data mahasiswa.
    """
    garis = "=" * 72
    print(garis)
    print(
        f"| {'No':<3} | {'NIM':<12} | {'Nama':<25} | "
        f"{'Nilai Akhir':<11} | {'Grade':<5} |"
    )
    print(garis)

    for idx, mhs in enumerate(daftar_mahasiswa, start=1):
        print(
            f"| {idx:<3} | {mhs['nim']:<12} | {mhs['nama']:<25} | "
            f"{mhs['nilai_akhir']:<11.2f} | {mhs['grade']:<5} |"
        )
    print(garis)


def main() -> None:
    """Fungsi utama untuk memproses dan menampilkan data nilai mahasiswa."""
    data_mahasiswa = [
        {
            "nama": "Najwa Syahirah Rosyan",
            "nim": "123140178",
            "nilai_uts": 88,
            "nilai_uas": 92,
            "nilai_tugas": 90,
        },
        {
            "nama": "Budi Santoso",
            "nim": "123140101",
            "nilai_uts": 75,
            "nilai_uas": 78,
            "nilai_tugas": 80,
        },
        {
            "nama": "Siti Aminah",
            "nim": "123140102",
            "nilai_uts": 62,
            "nilai_uas": 65,
            "nilai_tugas": 70,
        },
        {
            "nama": "Andi Wijaya",
            "nim": "123140103",
            "nilai_uts": 50,
            "nilai_uas": 55,
            "nilai_tugas": 58,
        },
        {
            "nama": "Rina Kusuma",
            "nim": "123140104",
            "nilai_uts": 40,
            "nilai_uas": 45,
            "nilai_tugas": 48,
        },
    ]

    for mhs in data_mahasiswa:
        nilai_akhir = hitung_nilai_akhir(
            mhs["nilai_uts"], mhs["nilai_uas"], mhs["nilai_tugas"]
        )
        mhs["nilai_akhir"] = nilai_akhir
        mhs["grade"] = tentukan_grade(nilai_akhir)

    print("=== Daftar Nilai Akhir Mahasiswa ===")
    tampilkan_tabel_nilai(data_mahasiswa)

    tertinggi = max(data_mahasiswa, key=lambda x: x["nilai_akhir"])
    terendah = min(data_mahasiswa, key=lambda x: x["nilai_akhir"])

    print("\n--- Ringkasan Nilai ---")
    print(
        f"Nilai Tertinggi : {tertinggi['nama']} ({tertinggi['nim']}) "
        f"- {tertinggi['nilai_akhir']:.2f} (Grade {tertinggi['grade']})"
    )
    print(
        f"Nilai Terendah  : {terendah['nama']} ({terendah['nim']}) "
        f"- {terendah['nilai_akhir']:.2f} (Grade {terendah['grade']})"
    )


if __name__ == "__main__":
    main()
