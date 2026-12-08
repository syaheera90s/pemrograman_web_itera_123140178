import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Aplikasi Manajemen Buku Pribadi', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('menampilkan judul aplikasi dan form tambah buku', () => {
    render(<App />);
    expect(screen.getByText('Manajemen Buku Pribadi')).toBeInTheDocument();
    expect(screen.getByLabelText('Judul Buku')).toBeInTheDocument();
    expect(screen.getByLabelText('Penulis')).toBeInTheDocument();
  });

  it('menampilkan pesan error validasi ketika form disubmit kosong', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Tambah Buku' }));
    expect(screen.getByText('Judul buku wajib diisi.')).toBeInTheDocument();
    expect(screen.getByText('Nama penulis wajib diisi.')).toBeInTheDocument();
  });

  it('dapat menambahkan buku baru dan menampilkannya di daftar', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Judul Buku'), {
      target: { value: 'Laskar Pelangi' },
    });
    fireEvent.change(screen.getByLabelText('Penulis'), {
      target: { value: 'Andrea Hirata' },
    });
    fireEvent.change(screen.getByLabelText('Status Buku'), {
      target: { value: 'milik' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tambah Buku' }));

    expect(screen.getByText('Laskar Pelangi')).toBeInTheDocument();
    expect(screen.getByText('Penulis: Andrea Hirata')).toBeInTheDocument();
  });

  it('dapat memfilter dan mencari buku berdasarkan status dan kata kunci', () => {
    render(<App />);
    // Tambah buku 1 (milik)
    fireEvent.change(screen.getByLabelText('Judul Buku'), {
      target: { value: 'Bumi Manusia' },
    });
    fireEvent.change(screen.getByLabelText('Penulis'), {
      target: { value: 'Pramoedya' },
    });
    fireEvent.change(screen.getByLabelText('Status Buku'), {
      target: { value: 'milik' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tambah Buku' }));

    // Tambah buku 2 (beli)
    fireEvent.change(screen.getByLabelText('Judul Buku'), {
      target: { value: 'Atomic Habits' },
    });
    fireEvent.change(screen.getByLabelText('Penulis'), {
      target: { value: 'James Clear' },
    });
    fireEvent.change(screen.getByLabelText('Status Buku'), {
      target: { value: 'beli' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tambah Buku' }));

    // Filter status 'Ingin Dibeli'
    fireEvent.click(screen.getByRole('button', { name: 'Ingin Dibeli' }));
    expect(screen.getByText('Atomic Habits')).toBeInTheDocument();
    expect(screen.queryByText('Bumi Manusia')).not.toBeInTheDocument();

    // Kembali ke Semua & cari berdasarkan penulis
    fireEvent.click(screen.getByRole('button', { name: 'Semua' }));
    fireEvent.change(screen.getByLabelText('Cari buku'), {
      target: { value: 'Pramoedya' },
    });
    expect(screen.getByText('Bumi Manusia')).toBeInTheDocument();
    expect(screen.queryByText('Atomic Habits')).not.toBeInTheDocument();
  });

  it('dapat menghapus buku dari daftar', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Judul Buku'), {
      target: { value: 'Filosofi Teras' },
    });
    fireEvent.change(screen.getByLabelText('Penulis'), {
      target: { value: 'Henry Manampiring' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tambah Buku' }));

    expect(screen.getByText('Filosofi Teras')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Hapus' }));
    expect(screen.queryByText('Filosofi Teras')).not.toBeInTheDocument();
  });

  it('dapat bernavigasi ke halaman Statistik dan menampilkan total buku', () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText('Judul Buku'), {
      target: { value: 'Clean Code' },
    });
    fireEvent.change(screen.getByLabelText('Penulis'), {
      target: { value: 'Robert C. Martin' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tambah Buku' }));

    fireEvent.click(screen.getByRole('link', { name: 'Statistik' }));
    expect(screen.getByText('Statistik Koleksi Buku')).toBeInTheDocument();
    expect(screen.getByText('Total Buku')).toBeInTheDocument();
  });
});
