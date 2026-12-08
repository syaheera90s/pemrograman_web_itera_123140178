"""Program utama untuk menguji modul password_gen."""

from password_gen import buat_password_acak

if __name__ == "__main__":
    print("=== Generator Password Acak ===")
    print(f"Password default (8 karakter) : {buat_password_acak()}")
    print(f"Password 12 karakter          : {buat_password_acak(12)}")
    print(f"Password 16 karakter          : {buat_password_acak(16)}")
