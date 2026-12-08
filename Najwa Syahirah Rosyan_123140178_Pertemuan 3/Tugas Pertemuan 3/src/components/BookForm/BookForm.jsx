import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './BookForm.css';

/**
 * Form reusable untuk menambah atau mengedit data buku
 * dengan validasi input wajib isi dan feedback error visual.
 */
function BookForm({ onSubmit, editingBook, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState('milik');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setStatus(editingBook.status);
      setErrors({});
    } else {
      setTitle('');
      setAuthor('');
      setStatus('milik');
    }
  }, [editingBook]);

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Judul buku wajib diisi.';
    }
    if (!author.trim()) {
      newErrors.author = 'Nama penulis wajib diisi.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({ title, author, status });

    if (!editingBook) {
      setTitle('');
      setAuthor('');
      setStatus('milik');
    }
    setErrors({});
  };

  return (
    <form className="book-form" onSubmit={handleSubmit} noValidate>
      <h2 className="book-form-title">
        {editingBook ? 'Edit Data Buku' : 'Tambah Buku Baru'}
      </h2>

      <div className="form-group">
        <label htmlFor="book-title">Judul Buku</label>
        <input
          id="book-title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
          }}
          placeholder="Contoh: Laskar Pelangi"
          className={errors.title ? 'input-error' : ''}
        />
        {errors.title && (
          <span className="error-message" role="alert">
            {errors.title}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="book-author">Penulis</label>
        <input
          id="book-author"
          type="text"
          value={author}
          onChange={(e) => {
            setAuthor(e.target.value);
            if (errors.author) setErrors((prev) => ({ ...prev, author: '' }));
          }}
          placeholder="Contoh: Andrea Hirata"
          className={errors.author ? 'input-error' : ''}
        />
        {errors.author && (
          <span className="error-message" role="alert">
            {errors.author}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="book-status">Status Buku</label>
        <select
          id="book-status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="milik">Sudah Dimiliki</option>
          <option value="baca">Sedang Dibaca</option>
          <option value="beli">Ingin Dibeli</option>
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {editingBook ? 'Simpan Perubahan' : 'Tambah Buku'}
        </button>
        {editingBook && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancelEdit}
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

BookForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  editingBook: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    status: PropTypes.oneOf(['milik', 'baca', 'beli']).isRequired,
  }),
  onCancelEdit: PropTypes.func,
};

BookForm.defaultProps = {
  editingBook: null,
  onCancelEdit: () => {},
};

export default BookForm;
