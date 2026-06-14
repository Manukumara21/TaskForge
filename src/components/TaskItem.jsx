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
    <div className="task-card">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <div className="task-text">
        {isEditing ? (
          <input
            type="text"
            value={updatedTitle}
            onChange={(e) =>
              setUpdatedTitle(e.target.value)
            }
          />
        ) : (
          <>
            <span
              className={
                task.completed
                  ? "completed"
                  : ""
              }
            >
              {task.title}
            </span>

            {" - "}

            <span
              className={task.priority.toLowerCase()}
            >
              {task.priority}
            </span>
          </>
        )}
      </div>

      {isEditing ? (
        <button onClick={handleSave}>
          Save
        </button>
      ) : (
        <button
          onClick={() =>
            setIsEditing(true)
          }
        >
          Edit
        </button>
      )}

      <button
        onClick={() =>
          deleteTask(task.id)
        }
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;