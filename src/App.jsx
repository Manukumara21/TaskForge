import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import "./App.css";

function App() {
const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
});
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // useEffect(() => {
  //   const savedTasks = JSON.parse(localStorage.getItem("tasks"));

  //   if (savedTasks) {
  //     setTasks(savedTasks);
  //   }
  // }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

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
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const editTask = (id, updatedTitle) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, title: updatedTitle }
          : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      task.priority === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app-container">
      <div className="app-shell">
        <div className="app-header">
          <p className="eyebrow">Productivity</p>
          <h1>TaskForge</h1>
          <p className="subtitle">
            Organize your priorities and keep your day moving.
          </p>
        </div>

        <TaskForm addTask={addTask} />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />

        <h2 className="section-title">Your Tasks</h2>

        <TaskList
          tasks={filteredTasks}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          editTask={editTask}
        />
      </div>
    </div>
  );
}

export default App;