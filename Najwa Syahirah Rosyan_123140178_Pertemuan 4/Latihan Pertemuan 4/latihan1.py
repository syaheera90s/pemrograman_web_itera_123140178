"""Latihan Mandiri 1: Identitas Diri & Eksperimen Print."""

nama = "Najwa Syahirah Rosyan"
nim = "123140178"
angkatan = "2023"
minat_penelitian = "Pengembangan Aplikasi Web & Kecerdasan Buatan"

# Eksperimen penggunaan parameter sep=' | '
print("Profil Mahasiswa", nama, nim, angkatan, minat_penelitian, sep=" | ")
print()

# Kartu identitas berbingkai karakter pagar (#) menggunakan escape character
garis = "#" * 58
print(garis)
print("#\t\tKARTU IDENTITAS MAHASISWA\t\t #")
print(garis)
print(f"# Nama\t\t: {nama:<39}#")
print(f"# NIM\t\t: {nim:<39}#")
print(f"# Angkatan\t: {angkatan:<39}#")
print(f"# Minat\t\t: {minat_penelitian:<39}#")
print(garis)
