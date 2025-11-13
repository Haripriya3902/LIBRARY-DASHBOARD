// src/pages/Logout.js
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout({ onLogout }) {
  const navigate = useNavigate();

  useEffect(() => {
    onLogout(); // clear login state
    navigate("/"); // redirect to SignIn page
  }, [onLogout, navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Logging out...</h2>
      <p>Redirecting to Sign In page...</p>
    </div>
  );
}

export default Logout;
