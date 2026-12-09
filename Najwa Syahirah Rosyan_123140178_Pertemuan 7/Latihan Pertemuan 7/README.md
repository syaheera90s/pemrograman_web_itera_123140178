# Latihan Pertemuan 7 — ProductsAPI (SQLAlchemy, Alembic & Pyramid)

## Deskripsi
Implementasi latihan modul Pertemuan 7 (`ProductsAPI`) menggunakan Pyramid, SQLAlchemy 2.0, Alembic, Marshmallow, Service Layer, CORS, dan `pytest`.

1. Membuat virtual environment & install dependensi:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   pip install -e .
   ```
2. Salin `.env.example` menjadi `.env` dan sesuaikan `DATABASE_URL` PostgreSQL.
3. Jalankan migrasi Alembic:
   ```bash
   alembic upgrade head
   ```
4. Jalankan server Pyramid:
   ```bash
   pserve development.ini --reload
   ```
5. Jalankan unit test:
   ```bash
   pytest -v
   ```
