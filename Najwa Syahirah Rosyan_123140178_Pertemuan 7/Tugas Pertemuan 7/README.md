# Tugas Pertemuan 7 — LibraryAPI (SQLAlchemy, Alembic & Pyramid)

## Identitas Mahasiswa
**Nama Lengkap:** Najwa Syahirah Rosyan
**NIM:** 123140178
- **Mata Kuliah**: Praktikum Pengembangan Aplikasi Web (PAW)
- **Pertemuan**:  07 - Basis Data: SQLAlchemy, Alembic & Pyramid
- **Repository**: `pemrograman_web_itera_123140178`

## Deskripsi Relasi 2 Model
Aplikasi **LibraryAPI** mengimplementasikan relasi **One-to-Many** menggunakan SQLAlchemy ORM:
- **`Author` (`authors`)**: menyimpan data penulis (`id`, `name`, `email` unik, `bio`, `created_at`, `updated_at`, `is_active`). Memiliki `relationship("Book", back_populates="author", cascade="all, delete-orphan")`.
- **`Book` (`books`)**: menyimpan data buku (`id`, `title`, `isbn` unik, `published_year`, `stock`, `author_id`, `created_at`, `updated_at`, `is_active`). Memiliki `ForeignKey("authors.id")` dan `relationship("Author", back_populates="books")`.

## Endpoint REST API
- `GET /api/v1/health` — Health check
- `GET /api/v1/authors`, `POST /api/v1/authors`, `GET /api/v1/authors/{id}`, `PUT/PATCH /api/v1/authors/{id}`, `DELETE /api/v1/authors/{id}`
- `GET /api/v1/books`, `POST /api/v1/books`, `GET /api/v1/books/{id}`, `PUT/PATCH /api/v1/books/{id}`, `DELETE /api/v1/books/{id}`

## Instalasi & Konfigurasi `.env`
1. Buat virtual environment dan install dependensi:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   pip install -r requirements.txt
   pip install -e .
   ```
2. Salin `.env.example` menjadi `.env` dan sesuaikan `DATABASE_URL` PostgreSQL Anda:
   ```env
   DATABASE_URL=postgresql+psycopg2://postgres:postgres@localhost:5432/library_db
   ```

## Perintah Migrasi Alembic
```bash
alembic upgrade head
```

## Menjalankan Server `pserve`
```bash
pserve development.ini --reload
```
Server berjalan di `http://localhost:6543`.

## Menjalankan Unit Test (`pytest`)
```bash
pytest -v
```
