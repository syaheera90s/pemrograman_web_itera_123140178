# Tugas Praktikum Pertemuan 4 — Python Dasar

## Identitas Mahasiswa
**Nama**: Najwa Syahirah Rosyan
**NIM**: 123140178
- **Mata Kuliah**: Praktikum Pengembangan Aplikasi Web (PAW)
- **Pertemuan**: 04 - Python Dasar
- **Repository**: `pemrograman_web_itera_123140178`
---

## Deskripsi Program

### 1. `tugas1_bmi.py` — Program Penghitung BMI (Body Mass Index)
Program menerima input berat badan (kg) dan tinggi badan (m) dari pengguna, lalu menghitung nilai BMI menggunakan rumus `berat / (tinggi * tinggi)`. Hasil perhitungan diklasifikasikan ke dalam 4 kategori (`Berat badan kurang`, `Berat badan normal`, `Berat badan berlebih`, dan `Obesitas`) menggunakan percabangan `if-elif-else` dan ditampilkan dengan format 2 angka di belakang koma.

### 2. `tugas2_nilai_mahasiswa.py` — Program Pengelolaan Data Nilai Mahasiswa
Program menyimpan data minimal 5 mahasiswa dalam struktur `list` berisi `dictionary` (`nama`, `nim`, `nilai_uts`, `nilai_uas`, `nilai_tugas`). Nilai akhir dihitung dengan bobot `30% UTS + 40% UAS + 30% Tugas`, kemudian ditentukan grade (`A` sampai `E`). Seluruh data ditampilkan dalam format tabel yang rapi di terminal beserta informasi mahasiswa dengan nilai akhir tertinggi dan terendah.

### 3. `math_operations.py` & `main.py` — Modul Matematika Python
- `math_operations.py`: Modul kustom yang berisi konstanta `PI = 3.14159`, fungsi luas dan keliling untuk 3 bentuk geometri (persegi, persegi panjang, lingkaran), serta 2 fungsi konversi suhu (`celsius_ke_fahrenheit` dan `celsius_ke_kelvin`).
- `main.py`: Program utama yang mengimpor `math_operations` menggunakan 2 cara berbeda (`import math_operations` dan `from math_operations import ...`) lalu menguji seluruh fungsi yang tersedia.

---

## Cara Menjalankan Program di Terminal (VS Code)

Pastikan Anda berada di dalam direktori `Tugas Pertemuan 4`, lalu jalankan perintah berikut:

1. **Soal 1 (Program Penghitung BMI)**:
   ```bash
   python tugas1_bmi.py
   ```

2. **Soal 2 (Program Pengelolaan Data Nilai Mahasiswa)**:
   ```bash
   python tugas2_nilai_mahasiswa.py
   ```

3. **Soal 3 (Modul Matematika Python)**:
   ```bash
   python main.py
   ```

---

## Screenshot Bukti Eksekusi Program

### Soal 1 (`tugas1_bmi.py`)
<img width="602" height="242" alt="image" src="https://github.com/user-attachments/assets/226d2371-dea7-4839-91d4-1f6053629654" />


### Soal 2 (`tugas2_nilai_mahasiswa.py`)
<img width="880" height="678" alt="image" src="https://github.com/user-attachments/assets/474cfdf7-b8ed-4c12-ac26-065654cc197a" />


### Soal 3 (`main.py`)
<img width="545" height="485" alt="Screenshot 2026-12-09 053902" src="https://github.com/user-attachments/assets/c2849699-14a0-45c3-955d-9a0a4d3cf945" />

