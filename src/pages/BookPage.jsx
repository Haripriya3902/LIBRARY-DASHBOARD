import React, { useState } from "react";
import BookForm from "../components/BookForm";
import BookList from "../components/BookList";

function BookPage({ books, onAddBook, onDeleteBook }) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>📖 Manage Your Books</h2>
      <input
        type="text"
        placeholder="🔍 Search by title, author..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          width: "60%",
          padding: "8px",
          margin: "10px 0",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />
      <BookForm onAddBook={onAddBook} />
      <BookList books={books} onDeleteBook={onDeleteBook} searchQuery={searchQuery} />
    </div>
  );
}

export default BookPage;
