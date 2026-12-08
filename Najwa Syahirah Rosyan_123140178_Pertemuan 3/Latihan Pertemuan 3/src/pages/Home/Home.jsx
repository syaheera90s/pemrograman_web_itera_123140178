import Card from '../../components/Card/Card';
import TaskForm from '../../components/TaskForm/TaskForm';
import TaskList from '../../components/TaskList/TaskList';
import { useTasks } from '../../context/TaskContext';
import { useWindowSize } from '../../hooks/useWindowSize';
import './Home.css';

function Home() {
  const { tasks, setTasks, addTask, toggleTask, deleteTask, stats } = useTasks();
  const { width } = useWindowSize();
  const isMobile = width < 768;

  const handleClearAll = () => {
    if (tasks.length === 0) return;
    if (window.confirm('Apakah Anda yakin ingin menghapus semua tugas?')) {
      setTasks([]);
    }
  };

  return (
    <div className="home-page">
      <div className="home-top-bar">
        <span className={`device-badge ${isMobile ? 'mobile' : 'desktop'}`}>
          {isMobile ? 'Mode Layar Mobile' : 'Mode Layar Desktop'} ({width}px)
        </span>
      </div>

      <Card title="Tambah Tugas Baru">
        <TaskForm onAddTask={addTask} />
      </Card>

      <div className="stats-bar">
        <div className="stats-info">
          <span>Total: <strong>{stats.total}</strong></span>
          <span>Selesai: <strong>{stats.completed}</strong></span>
          <span>Belum: <strong>{stats.pending}</strong></span>
        </div>
        <button
          type="button"
          className="clear-all-btn"
          onClick={handleClearAll}
          disabled={tasks.length === 0}
        >
          Hapus Semua Tugas
        </button>
      </div>

      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}

export default Home;
