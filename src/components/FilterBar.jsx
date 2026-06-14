function FilterBar({ filter, setFilter }) {
  return (
    <div style={{ margin: "20px 0" }}>
      <label>Filter by Priority: </label>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>
    </div>
  );
}

export default FilterBar;