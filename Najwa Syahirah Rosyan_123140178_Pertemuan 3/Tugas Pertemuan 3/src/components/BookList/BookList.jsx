import PropTypes from 'prop-types';
import './BookList.css';

const STATUS_LABELS = {
  milik: 'Dimiliki',
  baca: 'Sedang Dibaca',
  beli: 'Ingin Dibeli',
};

/**
 * Komponen daftar buku dengan aksi edit dan hapus.
 */
function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return (
      <div className="empty-state">
        <p>Tidak ada buku yang ditemukan.</p>
      </div>
    );
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <li key={book.id} className="book-card">
          <div className="book-info">
            <h3 className="book-title">{book.title}</h3>
            <p className="book-author">Penulis: {book.author}</p>
            <span className={`status-badge status-${book.status}`}>
              {STATUS_LABELS[book.status]}
            </span>
          </div>

          <div className="book-actions">
            <button
              type="button"
              className="btn-edit"
              onClick={() => onEdit(book)}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn-delete"
              onClick={() => onDelete(book.id)}
            >
              Hapus
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

BookList.propTypes = {
  books: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      author: PropTypes.string.isRequired,
      status: PropTypes.oneOf(['milik', 'baca', 'beli']).isRequired,
    })
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default BookList;
