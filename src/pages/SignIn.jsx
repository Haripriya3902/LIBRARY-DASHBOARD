import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignIn({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👈 Added state
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <div style={styles.container}>
          <h2 style={styles.title}>📚 Book Tracker Login</h2>

          <form onSubmit={handleSubmit} style={styles.form}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />

            <label style={styles.label}>Password</label>
            <div style={styles.passwordContainer}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.passwordInput}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.showBtn}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button type="submit" style={styles.loginBtn}>
              🔐 Sign In
            </button>
          </form>

          <div style={styles.links}>
            <button
              onClick={() => navigate("/forgot-password")}
              style={styles.linkBtn}
            >
              Forgot Password?
            </button>

            <button
              onClick={() => navigate("/signup")}
              style={styles.createAccountBtn}
            >
              ➕ Create Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundImage:
      "url('https://images.unsplash.com/photo-1512820790803-83ca734da794')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    height: "100%",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    maxWidth: "400px",
    padding: "30px",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: {
    marginBottom: "25px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  label: {
    textAlign: "left",
    fontWeight: "bold",
    color: "#444",
  },
  passwordContainer: {
    display: "flex",
    alignItems: "center",
  },
  passwordInput: {
    flex: 1,
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  showBtn: {
    marginLeft: "8px",
    padding: "8px 10px",
    border: "none",
    backgroundColor: "#e5e7eb",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  loginBtn: {
    backgroundColor: "#A5F3FC",
    border: "none",
    borderRadius: "8px",
    padding: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "15px",
  },
  links: {
    display: "flex",
    flexDirection: "column",
    marginTop: "20px",
    gap: "10px",
  },
  linkBtn: {
    background: "none",
    border: "none",
    color: "#0077cc",
    cursor: "pointer",
    textDecoration: "underline",
  },
  createAccountBtn: {
    backgroundColor: "#C7D2FE",
    border: "none",
    borderRadius: "8px",
    padding: "8px 12px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default SignIn;
