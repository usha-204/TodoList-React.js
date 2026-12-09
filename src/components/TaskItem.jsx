

import "./TaskItem.css";

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const handleEdit = () => {
    const newTitle = prompt("Edit your task:", task.title);

    if (newTitle && newTitle.trim()) {
      onEdit(task.id, newTitle.trim());
    }
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <div className="task-details">
          <h3>{task.title}</h3>

          <p>Created: {task.createdAt}</p>

          {task.completed && (
            <p className="completion-date">
              ✓ Completed on: {task.completedAt}
            </p>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button
          className="edit-btn"
          onClick={handleEdit}
          title="Edit task"
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
          title="Delete task"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
