import React from "react";

function SearchBar({ searchQuery, onSearch }) {
  return (
    <div style={styles.searchContainer}>
      <input
        type="text"
        placeholder="Search books by title or author..."
        value={searchQuery}
        onChange={(e) => onSearch(e.target.value)}
        style={styles.searchInput}
      />
    </div>
  );
}

const styles = {
  searchContainer: {
    marginBottom: "20px",
    textAlign: "center",
  },
  searchInput: {
    width: "60%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
};

export default SearchBar;
