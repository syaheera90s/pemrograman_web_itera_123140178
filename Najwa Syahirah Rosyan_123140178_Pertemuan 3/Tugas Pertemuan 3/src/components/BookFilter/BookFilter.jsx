import PropTypes from 'prop-types';
import './BookFilter.css';

const FILTER_OPTIONS = [
  { value: 'semua', label: 'Semua' },
  { value: 'milik', label: 'Dimiliki' },
  { value: 'baca', label: 'Sedang Dibaca' },
  { value: 'beli', label: 'Ingin Dibeli' },
];

/**
 * Komponen filter status dan pencarian buku berdasarkan judul atau penulis.
 */
function BookFilter({
  filterStatus,
  onFilterChange,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="book-filter">
      <div className="filter-tabs" role="group" aria-label="Filter status buku">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className={`filter-tab ${filterStatus === opt.value ? 'active' : ''}`}
            onClick={() => onFilterChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <input
        type="search"
        className="search-input"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Cari judul atau nama penulis..."
        aria-label="Cari buku"
      />
    </div>
  );
}

BookFilter.propTypes = {
  filterStatus: PropTypes.string.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  searchQuery: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
};

export default BookFilter;
