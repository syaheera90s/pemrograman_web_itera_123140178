"""Latihan Mandiri 3: Game Tebak Angka Rahasia Sederhana."""

angka_rahasia = 7

print("=== Game Tebak Angka Rahasia ===")
while True:
    tebakan = int(input("Masukkan tebakan angka Anda: "))
    if tebakan < angka_rahasia:
        print("Terlalu kecil!")
    elif tebakan > angka_rahasia:
        print("Terlalu besar!")
    else:
        print("Selamat, tebakan benar!")
        break
