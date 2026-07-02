import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [taskInput, setTaskInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    onAddTask(taskInput.trim());
    setTaskInput(''); 
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        className="todo-input"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        placeholder="What needs to be done?"
        autoComplete="off"
        maxLength="50" 
        required
      />
      <button type="submit" className="add-btn">Add Task</button>
    </form>
  );
}
export default TaskForm