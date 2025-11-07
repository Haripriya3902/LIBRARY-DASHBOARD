import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignIn.css'; // optional styling

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple static login (for demo)
    if (email === 'admin@gmail.com' && password === '123456') {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/library');
    } else {
      setError('Invalid email or password!');
    }
  };

  return (
    <div className="signin-container">
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit} className="signin-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Sign In</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export default SignIn;
