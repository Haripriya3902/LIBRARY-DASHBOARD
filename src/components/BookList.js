import React from 'react';

const BookList = ({ books, onDelete }) => {
  return (
    <div className="book-list">
      <h2>Library Books</h2>
      {books.length === 0 ? (
        <p>No books available. Add some!</p>
      ) : (
        <ul>
          {books.map((book) => (
            <li key={book.id}>
              <span>{book.title} by {book.author}</span>
              <button onClick={() => onDelete(book.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BookList;
