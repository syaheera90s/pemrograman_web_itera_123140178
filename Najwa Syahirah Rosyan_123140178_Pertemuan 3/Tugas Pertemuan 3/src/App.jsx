import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { BookProvider } from './context/BookContext';
import Home from './pages/Home/Home';
import Stats from './pages/Stats/Stats';
import './App.css';

function App() {
  return (
    <BookProvider>
      <BrowserRouter>
        <div className="app-shell">
          <header className="app-header">
            <div className="header-content">
              <h1>Manajemen Buku Pribadi</h1>
              <nav className="header-nav">
                <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
                  Koleksi Buku
                </NavLink>
                <NavLink to="/stats" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Statistik
                </NavLink>
              </nav>
            </div>
          </header>

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/stats" element={<Stats />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </BookProvider>
  );
}

export default App;
