import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import About from './components/About';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('react_todo_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('react_todo_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(), 
      text: text,
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompletedTasks = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const allCount = tasks.length;
  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div className="app-wrapper">
      <div className="todo-container">
        
        {/* Nav Menu */}
        <nav className="navbar">
          <Link to="/" className="nav-link">🏠 Workspace</Link>
          <Link to="/about" className="nav-link">ℹ️ About App</Link>
        </nav>

        <header className="app-header">
          <h2>My Task Studio</h2>
          <p className="subtitle">Organize your daily workflow seamlessly</p>
        </header>
        
        <Routes>
          <Route path="/" element={
            <div className="main-content">
              <TaskForm onAddTask={addTask} />

              {/* Counts interactive buttons */}
              <div className="filter-buttons">
                <button className={filter === 'all' ? 'active-filter' : ''} onClick={() => setFilter('all')}>
                  All <span className="count-badge">{allCount}</span>
                </button>
                <button className={filter === 'active' ? 'active-filter' : ''} onClick={() => setFilter('active')}>
                  Active <span className="count-badge">{activeCount}</span>
                </button>
                <button className={filter === 'completed' ? 'active-filter' : ''} onClick={() => setFilter('completed')}>
                  Done <span className="count-badge">{completedCount}</span>
                </button>
              </div>

              <ul className="todo-list">
                {filteredTasks.map((task) => (
                  <TaskItem 
                    key={task.id} 
                    task={task} 
                    onToggle={toggleTask} 
                    onDelete={deleteTask} 
                  />
                ))}
              </ul>

              {filteredTasks.length === 0 && (
                <div className="empty-state">
                  <p className="empty-message">✨ All clear here! No tasks found.</p>
                </div>
              )}

              {tasks.some(task => task.completed) && (
                <button className="clear-btn" onClick={clearCompletedTasks}>
                  🧹 Wipe All Completed Tasks
                </button>
              )}
            </div>
          } />

          <Route path="/about" element={<About />} />
        </Routes>

      </div>
    </div>
  );
}

export default App
