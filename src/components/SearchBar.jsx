function SearchBar({ value, onChange, onSubmit }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="input-group search-bar" onSubmit={handleSubmit}>
      <input type="search" className="form-control" placeholder="Enter school name or city"
        aria-label="Search schools" value={value}
        onChange={(e) => onChange(e.target.value)} />
      <button className="btn btn-accent" type="submit">
        <i className="bi bi-search"></i> Search
      </button>
    </form>
  );
}

export default SearchBar;
