function SearchBar({ search, setSearch }) {
  return (
    <div className="search-section">
      <input
        className="input-field"
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;