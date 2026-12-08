# Aplikasi Manajemen Buku Pribadi (Pertemuan 3 - React Basics)

**Nama:** Najwa Syahirah Rosyan  
**NIM:** 123140178  
- **Mata Kuliah**: Praktikum Pengembangan Aplikasi Web (PAW)
- **Pertemuan**: 03 - React Basics
- **Repository**: `pemrograman_web_itera_123140178`

## Deskripsi Aplikasi
Aplikasi web berbasis React untuk mencatat dan mengelola koleksi buku pribadi dengan kategori status **Sudah Dimiliki**, **Sedang Dibaca**, dan **Ingin Dibeli**. Data disimpan secara persisten di `localStorage` browser.

## Fitur Utama
- Tambah buku baru (Judul, Penulis, Status) dengan validasi form dan feedback error visual
- Edit dan hapus data buku
- Filter buku berdasarkan status (`Semua`, `Dimiliki`, `Sedang Dibaca`, `Ingin Dibeli`)
- Pencarian real-time berdasarkan judul atau nama penulis
- Halaman Statistik koleksi buku (`/stats`)
- Penyimpanan persisten menggunakan `localStorage`

## Fitur React yang Digunakan
- **Functional Components & Hooks:** `useState`, `useEffect`, `useMemo`, `useContext`
- **Custom Hooks:** `useLocalStorage.js` dan `useBookStats.js`
- **Context API:** `BookContext.jsx` untuk manajemen state global
- **React Router (`react-router-dom`):** Navigasi multi-halaman (`/` dan `/stats`)
- **PropTypes:** Validasi tipe props pada `BookForm`, `BookFilter`, `BookList`, dan `BookProvider`
- **Testing:** Vitest & React Testing Library (`src/App.test.jsx`)

## Instruksi Instalasi & Menjalankan Aplikasi
```bash
npm install
npm run dev
```

Untuk menjalankan unit test:
```bash
npm test
```

## Dokumentasi & Screenshot

> Jalankan aplikasi melalui **Live Server**, lalu simpan hasil tangkapan layar antarmuka ke `screenshotshalaman-koleksi.png` agar tampil di bawah ini.

```markdown
![Preview Personal Dashboard](screenshotshalaman-koleksi.png)
```
