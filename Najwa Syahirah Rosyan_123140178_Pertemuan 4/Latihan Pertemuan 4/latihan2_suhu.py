"""Latihan Mandiri 2: Kalkulator Konversi Suhu Interaktif."""

celcius = float(input("Masukkan suhu dalam derajat Celcius: "))

fahrenheit = celcius * 9 / 5 + 32
kelvin = celcius + 273.15

print(f"\nHasil Konversi Suhu:")
print(f"Celcius    : {celcius:.2f} °C")
print(f"Fahrenheit : {fahrenheit:.2f} °F")
print(f"Kelvin     : {kelvin:.2f} K")
