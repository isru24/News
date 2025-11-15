import React, { useEffect, useState } from "react";
import axios from "axios";

function Editor() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [newPost, setNewPost] = useState({ title: "", content: "" });

const token = localStorage.getItem("token"); 

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        "http://localhost/news/wp-json/news-workflow/v1/my-posts",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPosts(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Failed to fetch your posts.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setNewPost({ ...newPost, [e.target.name]: e.target.value });
  };

  const createPost = async (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.content) return;

    try {
      const res = await axios.post(
        "http://localhost/news/wp-json/wp/v2/posts",
        {
          title: newPost.title,
          content: newPost.content,
          status: "draft",
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status === 201) {
        setMessage("Post created successfully!");
        setNewPost({ title: "", content: "" });
        fetchMyPosts();
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to create post.");
    }
  };

  const submitForReview = async (postId) => {
    try {
      const res = await axios.post(
        `http://localhost/news/wp-json/news-workflow/v1/submit/${postId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        setMessage("Post submitted for review!");
        fetchMyPosts();
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to submit post.");
    }
  };

  return (
    <div style={containerStyle}>
      <aside style={sidebarStyle}>
        <h3>Editor Dashboard</h3>
      </aside>

      <main style={mainStyle}>
        <h2>Welcome, Editor</h2>
        {message && <p style={{ color: "green" }}>{message}</p>}

        <section style={{ marginBottom: "30px" }}>
          <h3>Create a New Post</h3>
          <form onSubmit={createPost}>
            <input
              type="text"
              name="title"
              placeholder="Post Title"
              value={newPost.title}
              onChange={handleInputChange}
              style={inputStyle}
              required
            />
            <textarea
              name="content"
              placeholder="Post Content"
              value={newPost.content}
              onChange={handleInputChange}
              style={{ ...inputStyle, height: "100px" }}
              required
            />
            <button type="submit" style={buttonStyle}>
              Create Post
            </button>
          </form>
        </section>

        <section>
          <h3>My Posts</h3>
          {loading ? (
            <p>Loading your posts...</p>
          ) : posts.length === 0 ? (
            <p>No posts yet.</p>
          ) : (
            posts.map((post) => (
              <div key={post.id} style={postCardStyle}>
                <h4>{post.title}</h4>
                <p>Status: {post.status}</p>
                {post.status !== "submitted" && (
                  <button
                    onClick={() => submitForReview(post.id)}
                    style={submitButtonStyle}
                  >
                    Submit for Review
                  </button>
                )}
              </div>
            ))
          )}
        </section>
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
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  border: "1px solid #ccc",
  borderRadius: "6px",
};
const buttonStyle = {
  padding: "8px 12px",
  backgroundColor: "#28a745",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};
const submitButtonStyle = { ...buttonStyle, backgroundColor: "#007bff" };

export default Editor;
