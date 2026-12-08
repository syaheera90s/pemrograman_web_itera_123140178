import { useBooks } from '../../context/BookContext';
import './Stats.css';

function Stats() {
  const { stats } = useBooks();

  return (
    <div className="stats-page">
      <h2>Statistik Koleksi Buku</h2>
      <div className="stats-grid">
        <div className="stat-card total">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total Buku</span>
        </div>
        <div className="stat-card milik">
          <span className="stat-value">{stats.milik}</span>
          <span className="stat-label">Sudah Dimiliki</span>
        </div>
        <div className="stat-card baca">
          <span className="stat-value">{stats.baca}</span>
          <span className="stat-label">Sedang Dibaca</span>
        </div>
        <div className="stat-card beli">
          <span className="stat-value">{stats.beli}</span>
          <span className="stat-label">Ingin Dibeli</span>
        </div>
      </div>
    </div>
  );
}

export default Stats;
