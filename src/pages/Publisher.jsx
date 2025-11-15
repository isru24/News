import React, { useEffect, useState } from "react";
import axios from "axios";

function Publisher() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

const token = localStorage.getItem("token"); 

  useEffect(() => {
    fetchSubmittedPosts();
  }, []);

  const fetchSubmittedPosts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
  "http://localhost/news/wp-json/news-workflow/v1/submitted-posts",
  { headers: { Authorization: `Bearer ${token}` } }
);

      setPosts(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch submitted posts.");
    } finally {
      setLoading(false);
    }
  };

  const reviewPost = async (postId, action) => {
    try {
      const res = await axios.post(
        `http://localhost/news/wp-json/news-workflow/v1/review/${postId}`,
        { action },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        setMessage(`Post ${action === "approve" ? "published" : "rejected"}!`);
        fetchSubmittedPosts();
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to review post.");
    }
  };

  return (
    <div style={containerStyle}>
      <aside style={sidebarStyle}>
        <h3>Publisher Dashboard</h3>
      </aside>

      <main style={mainStyle}>
        <h2>Welcome, Publisher</h2>
        {message && <p style={{ color: "green" }}>{message}</p>}

        {loading ? (
          <p>Loading submitted posts...</p>
        ) : posts.length === 0 ? (
          <p>No submitted posts yet.</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} style={postCardStyle}>
              <h4>{post.title}</h4>
              <p>Author: {post.author_name}</p>
              <p>Status: {post.status}</p>
              <button
                style={approveButtonStyle}
                onClick={() => reviewPost(post.id, "approve")}
              >
                Approve
              </button>
              <button
                style={rejectButtonStyle}
                onClick={() => reviewPost(post.id, "reject")}
              >
                Reject
              </button>
            </div>
          ))
        )}
      </main>
    </div>
  );
}

const containerStyle = { display: "flex", minHeight: "100vh" };
const sidebarStyle = {
  width: "220px",
  background: "#68149C",
  color: "#fff",
  padding: "20px",
};
const mainStyle = { flex: 1, padding: "20px", background: "#f4f6f8" };
const postCardStyle = {
  background: "#fff",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "8px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};
const approveButtonStyle = {
  padding: "6px 12px",
  marginRight: "10px",
  backgroundColor: "#28a745",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};
const rejectButtonStyle = {
  ...approveButtonStyle,
  backgroundColor: "#dc3545",
};

export default Publisher;
