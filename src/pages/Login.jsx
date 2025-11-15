import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const res = await axios.post(
      "http://localhost/news/wp-json/jwt-auth/v1/token",
      { username, password }
    );

    const token = res.data.token;
    localStorage.setItem("token", token);

    const userRes = await axios.get(
      "http://localhost/news/wp-json/news-workflow/v1/me",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const roles = userRes.data.roles || [];
    let userRole = "subscriber";

    if (roles.includes("news_publisher")) userRole = "publisher";
    else if (roles.includes("news_editor")) userRole = "editor";

    localStorage.setItem("role", userRole);

    if (userRole === "editor") navigate("/Editor");
    else if (userRole === "publisher") navigate("/Publisher");
    else navigate("/NewsFeed"); 
  } catch (err) {
    console.error(err);
    setError("Invalid username or password.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div style={containerStyle}>
      <form onSubmit={handleLogin} style={formStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
        />

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "Logging in..." : "Login"}
        </button>
        {error && <p style={errorStyle}>{error}</p>}
        <button
          type="button" 
          disabled={loading}
          style={btn}
          onClick={() => navigate("/")} 
        >
          Signup
        </button>
      </form>
    </div>
  );
}

const containerStyle = {
  display: "flex",
  height: "100vh",
  justifyContent: "center",
  alignItems: "center",
  background: "#dfd9e2ff",
};

const formStyle = {
  background: "#d8c1e7ff",
  padding: "2rem",
  borderRadius: "12px",
  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.97)",
  width: "320px",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "1rem",
  border: "1px solid #ccc",
  borderRadius: "8px",
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  background: "#68149C",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
};
const btn = {
  width: "100%",
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  background: "white",
  marginTop:'10px'
};

const errorStyle = { color: "red", marginTop: "1rem", textAlign: "center" };

export default Login;
