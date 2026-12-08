import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
      <h1>404 - Halaman Tidak Ditemukan</h1>
      <p>Maaf, halaman yang Anda cari tidak tersedia.</p>
      <Link to="/" style={{ color: '#0d9488', fontWeight: 600 }}>
        Kembali ke Beranda
      </Link>
    </div>
  );
}

export default NotFound;
