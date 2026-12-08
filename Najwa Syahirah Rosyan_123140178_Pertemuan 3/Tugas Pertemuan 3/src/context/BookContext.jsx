import { createContext, useContext, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useBookStats } from '../hooks/useBookStats';

const BookContext = createContext();

/**
 * Provider global untuk mengelola state daftar buku, pencarian, filter, dan CRUD.
 */
export function BookProvider({ children }) {
  const [books, setBooks] = useLocalStorage('manajemen_buku_data', []);
  const [filterStatus, setFilterStatus] = useState('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingBook, setEditingBook] = useState(null);

  const stats = useBookStats(books);

  // Tambah buku baru
  const addBook = ({ title, author, status }) => {
    const newBook = {
      id: Date.now().toString(),
      title: title.trim(),
      author: author.trim(),
      status,
      createdAt: new Date().toISOString(),
    };
    setBooks((prev) => [newBook, ...prev]);
  };

  // Perbarui data buku yang sedang diedit
  const updateBook = (id, updatedFields) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id
          ? {
              ...book,
              title: updatedFields.title.trim(),
              author: updatedFields.author.trim(),
              status: updatedFields.status,
            }
          : book
      )
    );
    setEditingBook(null);
  };

  // Hapus buku berdasarkan id
  const deleteBook = (id) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
    if (editingBook && editingBook.id === id) {
      setEditingBook(null);
    }
  };

  // Filter berdasarkan status dan pencarian judul/penulis
  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      const matchesStatus =
        filterStatus === 'semua' || book.status === filterStatus;
      const matchesSearch =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query);
      return matchesStatus && matchesSearch;
    });
  }, [books, filterStatus, searchQuery]);

  return (
    <BookContext.Provider
      value={{
        books,
        filteredBooks,
        stats,
        filterStatus,
        setFilterStatus,
        searchQuery,
        setSearchQuery,
        editingBook,
        setEditingBook,
        addBook,
        updateBook,
        deleteBook,
      }}
    >
      {children}
    </BookContext.Provider>
  );
}

BookProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useBooks() {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error('useBooks harus digunakan di dalam BookProvider');
  }
  return context;
}
