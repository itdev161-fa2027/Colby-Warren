import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { getPosts } from "../services/api";
import { AuthContext } from "../context/authContext";
import "./Home.css";

const categories = [
  "All",
  "Technology",
  "Lifestyle",
  "Tutorial",
  "Sports",
  "Gaming",
  "General",
];

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { user } = useContext(AuthContext);

  useEffect(() => {
    let active = true;

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getPosts(selectedCategory);

        if (active) {
          setPosts(data);
        }
      } catch (err) {
        if (active) {
          setError(
            "Failed to load posts. Make sure the backend server is running.",
          );
          console.error(err);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      active = false;
    };
  }, [selectedCategory]);

  return (
    <div className="container">
      <div className="home-header">
        <h1>Recent Posts</h1>

        {user ? (
          <Link to="/posts/create" className="create-post-button">
            Create New Post
          </Link>
        ) : (
          <p className="auth-message">
            <Link to="/login">Login</Link> or{" "}
            <Link to="/register">register</Link> to create posts.
          </p>
        )}
      </div>

      <div className="category-filter">
        <label htmlFor="category-filter">Filter by Category:</label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="posts-list">
        {loading ? (
          <div className="loading">Loading posts...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : posts.length === 0 ? (
          <div className="no-posts">
            <p>
              {selectedCategory === "All"
                ? "No posts yet. Check back later!"
                : `No posts found in the ${selectedCategory} category.`}
            </p>
          </div>
        ) : (
          posts.map((post) => <PostCard key={post._id} post={post} />)
        )}
      </div>
    </div>
  );
};

export default Home;
