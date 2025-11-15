import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "subscriber", 
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost/news/wp-json/news-workflow/v1/signup",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data.success) {
        setMessage("Signup successful! You can now login.");
        setFormData({
          username: "",
          email: "",
          password: "",
          role: "subscriber", 
        });
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setMessage("⚠️ " + (res.data.message || "Signup failed"));
      }
    } catch (err) {
      console.error(err);
      setMessage("Error signing up. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", borderRadius: "10px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Signup</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />
        </div>

        <div>
          <label>Role:</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={{ ...inputStyle, padding: "8px" }}
          >
            <option value="subscriber">Subscriber</option>
            <option value="news_editor">Editor</option>
            <option value="news_publisher">Publisher</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#68149C",
            color: "white",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
          }}
        >
          {loading ? "Signing up..." : "Signup"}
        </button>

        <button
          type="button"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#ffffff",
            color: "black",
            border: "none",
            cursor: "pointer",
          }}
          onClick={() => navigate("/login")}
        >
          Login
        </button>
      </form>

      {message && <p style={{ marginTop: "15px", color: "green" }}>{message}</p>}
    </div>
  );
}

const inputStyle = {
  width: "94%",
  padding: "10px",
  marginBottom: "1rem",
  marginLeft: "0.1rem",
  border: "1px solid #ccc",
  borderRadius: "8px",
};

export default Signup;
