import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const addTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  const editTask = (id) => {
    const updatedTitle = prompt("Enter new task name");

    if (!updatedTitle) return;

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              title: updatedTitle,
            }
          : task
      )
    );
  };
  const filteredTasks = tasks.filter((task) =>
  task.title
    .toLowerCase()
    .includes(search.toLowerCase())
);

  return (
    <div>
      <h1>Task Dashboard</h1>

      <TaskForm addTask={addTask} />
      <SearchBar
  search={search}
  setSearch={setSearch}
/>

      <h2>Tasks</h2>

      <h2>Tasks</h2>

<TaskList
  tasks={filteredTasks}
  deleteTask={deleteTask}
  toggleTask={toggleTask}
  editTask={editTask}
/>
    </div>
  );
}

export default App;