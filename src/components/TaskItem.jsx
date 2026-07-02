import React from 'react'

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-left-section" onClick={() => onToggle(task.id)}>
        <div className={`custom-checkbox ${task.completed ? 'checked' : ''}`}>
          {task.completed && <span className="checkmark">✓</span>}
        </div>
        <span className="task-text">
          {task.text}
        </span>
      </div>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onDelete(task.id);
        }} 
        className="delete-btn"
        title="Remove Task"
      >
        ✕
      </button>
    </li>
  );
}
export default TaskItem