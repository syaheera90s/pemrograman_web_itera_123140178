import { useState } from 'react';
import PropTypes from 'prop-types';
import './TaskForm.css';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Judul tugas tidak boleh kosong.');
      return;
    }
    onAddTask(title);
    setTitle('');
    setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form-row">
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          placeholder="Tambahkan tugas baru..."
          className="task-input"
        />
        <button type="submit" className="task-submit-btn">
          Tambah
        </button>
      </div>
      {error && <p className="task-error">{error}</p>}
    </form>
  );
}

TaskForm.propTypes = {
  onAddTask: PropTypes.func.isRequired,
};

export default TaskForm;
