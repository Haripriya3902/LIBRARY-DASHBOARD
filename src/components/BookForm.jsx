import React, { useState } from "react";

function BookForm({ onAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Fiction");
  const [year, setYear] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !author || !year) {
      alert("Please fill in all fields!");
      return;
    }

    const newBook = {
      id: Date.now(),
      title,
      author,
      category,
      year,
    };

    onAddBook(newBook);
    alert(`📚 "${title}" by ${author} added successfully!`);
    setTitle("");
    setAuthor("");
    setCategory("Fiction");
    setYear("");
  };

  const handleReset = () => {
    setTitle("");
    setAuthor("");
    setCategory("Fiction");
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
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.select}
        >
          <option value="Fiction">Fiction</option>
          <option value="Non-fiction">Non-fiction</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Biography">Biography</option>
          <option value="Mystery">Mystery</option>
          <option value="Science">Science</option>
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
  heading: {
    textAlign: "center",
    marginBottom: "15px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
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
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
  },
  addButton: {
    backgroundColor: "#004d40",
    color: "white",
    padding: "10px 15px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    flex: 1,
    marginRight: "10px",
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
