function FilterBar({ filter, setFilter }) {
  return (
    <div className="filter-section">
      <label className="filter-label">Filter by Priority</label>

      <select
        className="input-field"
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