import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import SignIn from './pages/SignIn';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);

  const addBook = (book) => {
    setBooks([...books, book]);
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    window.location.href = '/';
  };

  // Check login state
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Sign In Route */}
          <Route path="/" element={<SignIn />} />

          {/* Protected Library Page */}
          <Route
            path="/library"
            element={
              isLoggedIn ? (
                <div>
                  <h1>📚 My Library</h1>
                  <button className="logout" onClick={handleLogout}>Logout</button>
                  <BookForm onAdd={addBook} />
                  <BookList books={books} onDelete={deleteBook} />
                </div>
              ) : (
                <Navigate to="/" />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
