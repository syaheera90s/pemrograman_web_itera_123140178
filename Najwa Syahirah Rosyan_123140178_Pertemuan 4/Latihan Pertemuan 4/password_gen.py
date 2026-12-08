"""Latihan Mandiri 6: Modul Generator Password Acak."""

import random
import string


def buat_password_acak(panjang: int = 8) -> str:
    """Menghasilkan password acak dari kombinasi huruf dan angka.

    Args:
        panjang (int): Panjang password yang diinginkan (default: 8).

    Returns:
        str: Password acak yang dihasilkan.
    """
    karakter = string.ascii_letters + string.digits
    return "".join(random.choice(karakter) for _ in range(panjang))
