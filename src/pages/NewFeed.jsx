import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function NewsFeed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPublishedPosts();
  }, []);

  const fetchPublishedPosts = async () => {
    try {
      const res = await axios.get(
        "http://localhost/news/wp-json/wp/v2/posts?status=publish&_embed"
      );
      setPosts(res.data);
    } catch (err) {
      console.error("Failed to fetch published posts:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <h1>Latest News</h1>
      </header>

      {loading ? (
        <p>Loading news...</p>
      ) : posts.length === 0 ? (
        <p>No news available yet.</p>
      ) : (
        <div style={gridStyle}>
          {posts.map((post) => {
            const featuredImage =
              post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

            return (
              <article key={post.id} style={cardStyle}>
                {featuredImage && (
                  <img
                    src={featuredImage}
                    alt={post.title.rendered}
                    style={imageStyle}
                  />
                )}
                <h2 dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                <div
                  dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                  style={{ marginBottom: "10px" }}
                />
                <p style={metaStyle}>
                  By {post._embedded?.author?.[0]?.name || "Unknown"} |{" "}
                  {new Date(post.date).toLocaleDateString()}
                </p>
                <Link to={`/news/${post.id}`} style={linkStyle}>
                  Read More →
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

const containerStyle = {
  margin: "0 auto",
  padding: "20px",
  fontFamily: "Arial, sans-serif",
  background:"#c49cdeff"
};

const headerStyle = {
  textAlign: "center",
  marginBottom: "30px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
  gap: "20px",
};

const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "8px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};

const imageStyle = {
  width: "100%",
  height: "200px",
  objectFit: "cover",
  borderRadius: "6px",
  marginBottom: "10px",
};

const metaStyle = {
  fontSize: "12px",
  color: "#666",
};

const linkStyle = {
  display: "inline-block",
  marginTop: "10px",
  color: "#0073aa",
  textDecoration: "none",
  fontWeight: "bold",
};

export default NewsFeed;
