import { useTasks } from '../../context/TaskContext';

function About() {
  const { stats } = useTasks();

  return (
    <div className="about-page">
      <h2>Tentang Aplikasi</h2>
      <p>
        Aplikasi Task Manager ini dibuat sebagai latihan praktikum Pertemuan 3
        (React Basics) menggunakan Functional Components, Hooks, React Router,
        Custom Hooks, dan Context API.
      </p>
      <p className="about-stats">
        Saat ini Anda memiliki total <strong>{stats.total}</strong> tugas yang
        tersimpan di sistem.
      </p>
    </div>
  );
}

export default About;
