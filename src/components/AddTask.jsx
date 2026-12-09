

import { useState } from "react";
import "./AddTask.css";

function AddTask({ onAddTask }) {
  const [taskName, setTaskName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!taskName.trim()) return;

    onAddTask(taskName.trim());
    setTaskName("");
  };

  return (
    <section className="add-task-section">
      <h2>Create a New Task</h2>

      <form onSubmit={handleSubmit} className="add-task-form">
        <input
          type="text"
          placeholder="What do you need to accomplish?"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <button type="submit">+ Add Task</button>
      </form>
    </section>
  );
}

export default AddTask;
