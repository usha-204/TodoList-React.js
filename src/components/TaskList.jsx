

import TaskItem from "./TaskItem";
import "./TaskList.css";

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  return (
    <section className="task-list-section">
      <div className="task-list-heading">
        <h2>My Tasks</h2>
        <span>{tasks.length} Tasks</span>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">✓</div>
          <h3>No tasks yet!</h3>
          <p>Add your first task and start organizing your day.</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;
