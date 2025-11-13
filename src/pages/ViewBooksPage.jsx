import React from "react";
import { useNavigate } from "react-router-dom";

function ViewBooksPage({ books, onDeleteBook }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("You have been logged out!");
    navigate("/"); // Redirect to login page
  };

  const sortedBooks = [...books].sort((a, b) =>
    a.title.localeCompare(b.title)
  );

  return (
    <div style={styles.background}>
      {/* ✅ Logout button */}
      <button onClick={handleLogout} style={styles.logoutBtn}>🚪 Logout</button>

      <div style={styles.overlay}>
        <div style={styles.container}>
          <h2>📚 All Books</h2>
          {sortedBooks.length === 0 ? (
            <p>No books available.</p>
          ) : (
            <ul style={styles.list}>
              {sortedBooks.map((book) => (
                <li key={book.id} style={styles.listItem}>
                  <div style={styles.bookInfo}>
                    <strong>{book.title}</strong> — {book.author}{" "}
                    <span style={styles.category}>({book.category})</span>
                    {book.year && <span style={styles.year}> 📅 {book.year}</span>}
                  </div>
                  <button
                    onClick={() => onDeleteBook(book.id)}
                    style={styles.deleteBtn}
                  >
                    ❌ Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  background: {
    backgroundImage:
      "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1470&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    position: "relative",
  },
  overlay: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 0",
  },
  container: {
    backgroundColor: "#f0f8ff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
    width: "80%",
    maxWidth: "800px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    backgroundColor: "#fff",
    margin: "10px 0",
    padding: "12px 15px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.05)",
  },
  bookInfo: {
    flex: 1,
  },
  category: {
    fontStyle: "italic",
    color: "#555",
  },
  year: {
    marginLeft: "8px",
    color: "#777",
    fontSize: "0.9em",
  },
  deleteBtn: {
    backgroundColor: "#ff6b6b",
    border: "none",
    color: "white",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  logoutBtn: {
    position: "absolute",
    top: "20px",
    right: "20px",
    backgroundColor: "#ff6b6b",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default ViewBooksPage;


