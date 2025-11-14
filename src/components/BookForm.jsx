// src/components/BookForm.jsx
import React, { useState } from "react";

function BookForm({ onAddBook }) {
  // local fallback so the form doesn't crash if parent forgot to pass onAddBook
  const fallbackOnAddBook = (book) => {
    console.log("fallback onAddBook called:", book);
    alert("onAddBook not provided; check parent. Book logged to console.");
  };

  const addBookHandler = typeof onAddBook === "function" ? onAddBook : fallbackOnAddBook;

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState(""); // start empty so placeholder shows
  const [year, setYear] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submit pressed", { title, author, category, year });

    // validation
    if (!title.trim() || !author.trim() || !category.trim() || !year) {
      alert("Please fill in all fields (including selecting a category).");
      return;
    }

    const newBook = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      category,
      year,
    };

    try {
      addBookHandler(newBook);
      alert(`📚 "${newBook.title}" added!`);
      // reset
      setTitle("");
      setAuthor("");
      setCategory("");
      setYear("");
    } catch (err) {
      console.error("Error in onAddBook:", err);
      alert("An error occurred adding the book (see console).");
    }
  };

  const handleReset = () => {
    setTitle("");
    setAuthor("");
    setCategory("");
    setYear("");
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.heading}>📘 Add a New Book</h3>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Author Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={styles.input}
        />

        {/* Category dropdown */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.select}
          required
        >
          <option value="" disabled>
            -- Select Category --
          </option>
          <option value="Fiction">Fiction</option>
          <option value="Non-fiction">Non-fiction</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Biography">Biography</option>
          <option value="Mystery">Mystery</option>
          <option value="Science">Science</option>
          <option value="Technology">Technology</option>
          <option value="History">History</option>
          <option value="Romance">Romance</option>
          <option value="Adventure">Adventure</option>
        </select>

        <input
          type="number"
          placeholder="Publication Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          style={styles.input}
        />

        <div style={styles.buttonGroup}>
          <button type="submit" style={styles.addButton}>
            ➕ Add Book
          </button>
          <button type="button" onClick={handleReset} style={styles.resetButton}>
            🔄 Reset
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "lightseagreen",
    padding: "25px",
    borderRadius: "12px",
    marginBottom: "25px",
    boxShadow: "0px 3px 10px rgba(0,0,0,0.15)",
    color: "white",
  },
  heading: { textAlign: "center", marginBottom: "15px" },
  form: { display: "flex", flexDirection: "column", gap: "12px" },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    outline: "none",
  },
  select: {
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    outline: "none",
    backgroundColor: "white",
    color: "black",
    fontWeight: "600",
  },
  buttonGroup: { display: "flex", gap: "10px" },
  addButton: {
    backgroundColor: "#004d40",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    flex: 1,
  },
  resetButton: {
    backgroundColor: "#ff7043",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    flex: 1,
  },
};

export default BookForm;
