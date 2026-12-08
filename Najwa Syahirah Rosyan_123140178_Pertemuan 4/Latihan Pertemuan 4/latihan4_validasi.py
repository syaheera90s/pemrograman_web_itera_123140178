"""Latihan Mandiri 4: Fungsi Validator Password."""


def validasi_password(password: str) -> bool:
    """Memvalidasi password minimal 8 karakter dan mengandung minimal 1 angka.

    Args:
        password (str): String password yang akan divalidasi.

    Returns:
        bool: True jika valid, False jika tidak valid.
    """
    if len(password) < 8:
        return False
    ada_angka = any(karakter.isdigit() for karakter in password)
    return ada_angka


if __name__ == "__main__":
    contoh_password = [
        "abc123",
        "passwordtanpaangka",
        "Rahasia123",
        "itera2026",
        "1234567",
    ]

    for pwd in contoh_password:
        status = "VALID" if validasi_password(pwd) else "TIDAK VALID"
        print(f"Password '{pwd}' -> {status}")
