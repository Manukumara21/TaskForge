import { useState } from "react";

function TaskItem({
  task,
  deleteTask,
  toggleTask,
  editTask,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [updatedTitle, setUpdatedTitle] =
    useState(task.title);

  const handleSave = () => {
    if (updatedTitle.trim() === "") return;

    editTask(task.id, updatedTitle);
    setIsEditing(false);
  };

  return (
    <div className={`task-card ${task.completed ? "task-completed" : ""}`}>
      <input
        className="task-checkbox"
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <div className="task-text">
        {isEditing ? (
          <input
            className="input-field"
            type="text"
            value={updatedTitle}
            onChange={(e) => setUpdatedTitle(e.target.value)}
          />
        ) : (
          <>
            <span className={task.completed ? "task-title completed" : "task-title"}>
              {task.title}
            </span>

            <span className={`task-badge ${task.priority.toLowerCase()}`}>
              {task.priority}
            </span>
          </>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <button className="btn btn-primary" onClick={handleSave}>
            Save
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}

        <button className="btn btn-danger" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;