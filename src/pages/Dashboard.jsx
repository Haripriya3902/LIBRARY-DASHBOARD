import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

function Dashboard() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  const handleAddBook = (book) => {
    setBooks([...books, book]);
  };

  const handleDeleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <h2>📖 Library Dashboard</h2>
      <p>Welcome, to the LIBRARY Dashboard </p>

      <BookForm onAddBook={handleAddBook} />
      <BookList books={books} onDeleteBook={handleDeleteBook} />

      <button onClick={handleLogout} style={styles.logoutButton}>
        🚪 Logout
      </button>
    </div>
  );
}

const styles = {
  container: {
    width: "600px",
    margin: "50px auto",
    textAlign: "center",
  },
  logoutButton: {
    marginTop: "20px",
    backgroundColor: "#6c757d",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Dashboard;
