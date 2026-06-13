function TaskItem({ task, deleteTask, toggleTask, editTask }) {
  return (
    <div
      style={{
        margin: "10px 0",
        padding: "10px",
        border: "1px solid gray",
      }}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <span
        style={{
          marginLeft: "10px",
          textDecoration: task.completed
            ? "line-through"
            : "none",
        }}
      >
        {task.title} - {task.priority}
      </span>

      <button
        onClick={() => editTask(task.id)}
        style={{ marginLeft: "10px" }}
      >
        Edit
      </button>

      <button
        onClick={() => deleteTask(task.id)}
        style={{ marginLeft: "10px" }}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;