
import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Learn GitHub Actions', completed: false },
    { id: 2, title: 'Write automated tests', completed: true },
  ]);

  const [newTask, setNewTask] = useState('');

  function addTask(e) {
    e.preventDefault();

    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: newTask.trim(),
        completed: false,
      },
    ]);

    setNewTask('');
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  const completedCount = tasks.filter(
    task => task.completed
  ).length;

  return (
    <main className="dashboard">
      <header>
        <span className="logo">TaskFlow</span>
        <span className="status">Productivity Dashboard</span>
      </header>

      <section className="welcome">
        <p>YOUR WORKSPACE</p>
       <h1>Welcome to TaskFlow!</h1>
        <p>Stay organized and get things done.</p>
        <p>Manage your tasks.</p>
      </section>

      <section className="stats">
        <article>
          <span>Total Tasks</span>
          <strong data-testid="total-count">{tasks.length}</strong>
        </article>

        <article>
          <span>Completed</span>
          <strong data-testid="completed-count">
            {completedCount}
          </strong>
        </article>

        <article>
          <span>Remaining</span>
          <strong data-testid="remaining-count">
            {tasks.length - completedCount}
          </strong>
        </article>
      </section>

      <section className="task-section">
        <h2>My Tasks</h2>

        <form onSubmit={addTask}>
          <input
            aria-label="New task"
            placeholder="Enter a new task..."
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>

        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              <label>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span className={task.completed ? 'done' : ''}>
                  {task.title}
                </span>
              </label>

              <button
                className="delete"
                onClick={() => deleteTask(task.id)}
                aria-label={`Delete ${task.title}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && (
          <p className="empty">No tasks yet. Add your first task!</p>
        )}
      </section>

      <footer>
        Built with React & Vite | TaskFlow
      </footer>
    </main>
  );
}

export default App;
