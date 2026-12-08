import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import NotFound from './pages/NotFound/NotFound';
import './App.css';

function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <div className="app-wrapper">
          <header className="App-header">
            <h1>Latihan Pertemuan 3 — Task Manager</h1>
            <nav className="app-nav">
              <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
                Home
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
                About
              </NavLink>
            </nav>
          </header>

          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;
