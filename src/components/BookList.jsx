import React from "react";

function BookList({ books, onDeleteBook, searchQuery }) {
  // Filter books by title or author
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h3>📚 Book List</h3>
      {filteredBooks.length === 0 ? (
        <p>No books found!</p>
      ) : (
        <ul style={styles.list}>
          {filteredBooks.map((book) => (
            <li key={book.id} style={styles.listItem}>
              <strong>{book.title}</strong> by {book.author}
              <button onClick={() => onDeleteBook(book.id)} style={styles.deleteBtn}>
                ❌ Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    margin: "10px 0",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #eee",
    paddingBottom: "5px",
  },
  deleteBtn: {
    backgroundColor: "#ff4d4f",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default BookList;
