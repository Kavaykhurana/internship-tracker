const SearchFilter = ({ search, onSearchChange, status, onStatusChange }) => {
  return (
    <div className="search-filter">
      <div className="search-input-wrapper">
        <span className="search-icon">&#128269;</span>
        <input
          type="text"
          placeholder="Search by company or role..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="status-filter"
      >
        <option value="">All Statuses</option>
        <option value="Applied">Applied</option>
        <option value="OA">OA</option>
        <option value="Interview">Interview</option>
        <option value="Rejected">Rejected</option>
        <option value="Offer">Offer</option>
      </select>
    </div>
  );
};

export default SearchFilter;
