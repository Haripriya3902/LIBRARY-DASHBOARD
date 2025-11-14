import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddBookPage({ onAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [year, setYear] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBook = {
      id: Date.now(),
      title,
      author,
      category,
      year,
    };
    onAddBook(newBook);
    navigate("/view-books");
  };

  const handleLogout = () => {
    alert("You have been logged out!");
    navigate("/");
  };

  return (
    <div style={styles.background}>
      <button onClick={handleLogout} style={styles.logoutBtn}>🚪 Logout</button>

      <div style={styles.overlay}>
        <div style={styles.container}>
          <h2>➕ Add New Book</h2>

          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              placeholder="Book Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={styles.input}
            />

            <input
              type="text"
              placeholder="Author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
              style={styles.input}
            />

            {/* ✅ Category Dropdown */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              style={styles.input}
            >
              <option value="">-- Select Category --</option>
              <option value="Fiction">Fiction</option>
              <option value="Science">Science</option>
              <option value="Technology">Technology</option>
              <option value="History">History</option>
              <option value="Biography">Biography</option>
              <option value="Education">Education</option>
              <option value="Kids">Kids</option>
            </select>

            <input
              type="number"
              placeholder="Year of Publishing"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              style={styles.input}
            />

            <button type="submit" style={styles.addBtn}>📘 Add Book</button>
          </form>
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
  },
  container: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
    width: "80%",
    maxWidth: "500px",
  },
  form: { display: "flex", flexDirection: "column", gap: "12px" },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  addBtn: {
    backgroundColor: "#A7F3D0",
    border: "none",
    borderRadius: "8px",
    padding: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  logoutBtn: {
    position: "absolute",
    top: "20px",
    right: "20px",
    backgroundColor: "#ff6b6b",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    padding: "8px 14px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default AddBookPage;
