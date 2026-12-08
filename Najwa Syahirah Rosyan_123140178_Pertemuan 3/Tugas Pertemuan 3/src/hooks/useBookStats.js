import { useMemo } from 'react';

/**
 * Custom hook untuk menghitung statistik koleksi buku berdasarkan status.
 * @param {Array} books - Daftar objek buku
 */
export function useBookStats(books) {
  return useMemo(() => {
    const total = books.length;
    const milik = books.filter((b) => b.status === 'milik').length;
    const baca = books.filter((b) => b.status === 'baca').length;
    const beli = books.filter((b) => b.status === 'beli').length;
    return { total, milik, baca, beli };
  }, [books]);
}
