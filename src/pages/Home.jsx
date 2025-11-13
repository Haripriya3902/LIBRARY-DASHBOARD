import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home({ books }) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Group books by category
  const getBooksByCategory = (category) =>
    books.filter((b) => b.category === category);

  const categories = [
    { name: "Fiction", emoji: "📖", color: "#CDE7BE" },
    { name: "Non-Fiction", emoji: "📘", color: "#BDE0FE" },
    { name: "Fantasy", emoji: "🌈", color: "#FAD2E1" },
    { name: "Biography", emoji: "👤", color: "#FFF1B6" },
    { name: "Science", emoji: "🔬", color: "#A2D2FF" },
    { name: "Mystery", emoji: "🕵️", color: "#E2F0CB" },
  ];

  const totalBooks = books.length;
  const fictionBooks = getBooksByCategory("Fiction").length;
  const bioBooks = getBooksByCategory("Biography").length;

  // Filtered books for search
  const filteredBooks = (selectedCategory === "All"
    ? [...books]
    : selectedCategory
    ? [...getBooksByCategory(selectedCategory)]
    : []
  ).filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={styles.background}>
      <div style={styles.overlay}>
        {/* Logout button */}
        <button onClick={() => navigate("/logout")} style={styles.logoutBtn}>
          🚪 Logout
        </button>

        <h1 style={styles.header}>📚 Library Dashboard</h1>

        {/* Overview Summary */}
        <div style={styles.summaryContainer}>
          <div style={{ ...styles.summaryCard, backgroundColor: "#FDE2E4" }}>
            <h3>{totalBooks}</h3>
            <p>Total Books</p>
          </div>

        </div>

        {/* Category Cards */}
        <div style={styles.stats}>
          {categories.map((cat) => {
            const count = getBooksByCategory(cat.name).length;
            return (
              <div
                key={cat.name}
                style={{ ...styles.card, backgroundColor: cat.color }}
              >
                <strong>
                  {cat.emoji} {cat.name}:
                </strong>{" "}
                {count}
                <button
                  onClick={() =>
                    setSelectedCategory(
                      selectedCategory === cat.name ? null : cat.name
                    )
                  }
                  style={styles.viewBtn}
                >
                  👁️ View
                </button>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div style={styles.btnContainer}>
          <button style={styles.addBtn} onClick={() => navigate("/add-book")}>
            ➕ Add New Book
          </button>
          <button
            style={styles.viewListBtn}
            onClick={() => navigate("/view-books")}
          >
            📚 View Book List
          </button>
        </div>

        {/* Display selected category or all books */}
        {selectedCategory && (
          <div style={styles.listContainer}>
            <h3 style={styles.listHeader}>
              {selectedCategory === "All"
                ? "📚 All Books"
                : `📂 ${selectedCategory} Books`}
            </h3>

            {/* Search Bar */}
            <input
              type="text"
              placeholder="🔍 Search by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchBar}
            />

            <ul style={styles.bookList}>
              {filteredBooks.length === 0 ? (
                <p style={{ textAlign: "center", color: "#666" }}>
                  No books found.
                </p>
              ) : (
                filteredBooks
                  .sort((a, b) => a.title.localeCompare(b.title))
                  .map((b) => (
                    <li key={b.id} style={styles.bookItem}>
                      <strong>{b.title}</strong> — {b.author}{" "}
                      <span style={styles.categoryTag}>{b.category}</span>
                      {b.year && (
                        <span style={styles.yearTag}>📅 {b.year}</span>
                      )}
                    </li>
                  ))
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  background: {
    backgroundImage:
      "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2000&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: "40px",
    borderRadius: "15px",
    width: "85%",
    margin: "50px auto",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
    textAlign: "center",
    position: "relative",
  },
  header: {
    color: "#333",
    marginBottom: "25px",
    fontSize: "28px",
  },
  summaryContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  summaryCard: {
    padding: "15px 25px",
    borderRadius: "10px",
    boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
    textAlign: "center",
    minWidth: "150px",
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
    fontSize: "18px",
    color: "#333",
    fontWeight: "bold",
    transition: "transform 0.2s",
  },
  cardHover: {
    transform: "scale(1.03)",
  },
  viewBtn: {
    backgroundColor: "white",
    color: "#333",
    border: "1px solid #999",
    borderRadius: "6px",
    padding: "4px 10px",
    cursor: "pointer",
    marginLeft: "10px",
    fontSize: "14px",
    fontWeight: "bold",
  },
  listContainer: {
    marginTop: "40px",
    textAlign: "left",
    backgroundColor: "#FAF9F6",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
  },
  listHeader: {
    color: "#333",
    marginBottom: "15px",
  },
  searchBar: {
    padding: "10px",
    width: "100%",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginBottom: "15px",
    outline: "none",
  },
  bookList: {
    listStyle: "none",
    padding: 0,
  },
  bookItem: {
    backgroundColor: "#f0f0f0",
    margin: "8px 0",
    padding: "10px",
    borderRadius: "8px",
    transition: "0.3s",
  },
  categoryTag: {
    backgroundColor: "#e0e0e0",
    borderRadius: "5px",
    padding: "2px 6px",
    marginLeft: "10px",
    fontSize: "12px",
    color: "#444",
  },
  yearTag: {
    marginLeft: "10px",
    color: "#666",
    fontSize: "13px",
  },
  btnContainer: {
    marginTop: "40px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },
  addBtn: {
    backgroundColor: "#D8E2DC",
    border: "none",
    padding: "12px 20px",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
  viewListBtn: {
    backgroundColor: "#FAE1DD",
    border: "none",
    padding: "12px 20px",
    borderRadius: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
  logoutBtn: {
    position: "absolute",
    top: "20px",
    right: "30px",
    backgroundColor: "#BEE1E6",
    color: "#333",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Home;
