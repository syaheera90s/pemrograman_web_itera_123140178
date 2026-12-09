# Tugas Praktikum Pertemuan 6 — Pyramid Framework (CRUD Mahasiswa & Matakuliah)

## Identitas Mahasiswa
**Nama Lengkap:** Najwa Syahirah Rosyan
**NIM:** 123140178
- **Mata Kuliah**: Praktikum Pengembangan Aplikasi Web (PAW)
- **Pertemuan**:  05 - Python OOP
- **Repository**: `pemrograman_web_itera_123140178`


## Deskripsi Aplikasi

Aplikasi ini adalah RESTful API berbasis **Pyramid Framework** dan **PostgreSQL** (dengan **SQLAlchemy ORM** dan **Alembic**) untuk mengelola data **Mahasiswa** dan **Matakuliah**.

Fitur utama:
- Manajemen data **Mahasiswa** (`GET`, `POST`, `PUT`, `DELETE` pada `/api/mahasiswa`)
- Manajemen data **Matakuliah** (`GET`, `POST`, `PUT`, `DELETE` pada `/api/matakuliah`)
- Validasi input (field wajib, tipe data `sks` dan `semester` berupa integer positif `> 0`, serta keunikan `nim` dan `kode_mk`)
- Migrasi skema database menggunakan **Alembic**
- Seeding data awal melalui `initialize_pyramid_mahasiswa_db`

## Langkah Instalasi & Menjalankan Server

1. **Buat database PostgreSQL:**
   ```sql
   CREATE DATABASE pyramid_mahasiswa;
   ```

2. **Buat dan aktifkan Virtual Environment:**
   ```bash
   python -m venv venv
   # Windows (PowerShell):
   venv\Scripts\Activate.ps1
   # macOS/Linux:
   source venv/bin/activate
   ```

3. **Instal dependensi proyek:**
   ```bash
   pip install --upgrade pip setuptools
   pip install -e .
   ```

4. **Sesuaikan koneksi database** pada `development.ini` (`sqlalchemy.url = postgresql://postgres:postgres@localhost:5432/pyramid_mahasiswa`).

5. **Jalankan migrasi Alembic:**
   ```bash
   alembic -c development.ini upgrade head
   ```

6. **Jalankan seeding data awal:**
   ```bash
   initialize_pyramid_mahasiswa_db development.ini
   ```

7. **Jalankan server Pyramid:**
   ```bash
   pserve development.ini --reload
   ```
   Server akan berjalan di `http://localhost:6543`.

## Dokumentasi Pengujian (Screenshot)

> Lampirkan tangkapan layar (screenshot) hasil eksekusi pengujian cURL / Postman untuk seluruh endpoint **Mahasiswa** dan **Matakuliah** di bawah ini sebelum mengumpulkan ke GitHub:

- `GET /api/mahasiswa` & `GET /api/mahasiswa/{id}`: *(tambahkan screenshot)*
- `POST`, `PUT`, `DELETE /api/mahasiswa`: *(tambahkan screenshot)*
- `GET /api/matakuliah` & `GET /api/matakuliah/{id}`: *(tambahkan screenshot)*
- `POST`, `PUT`, `DELETE /api/matakuliah`: *(tambahkan screenshot)*
