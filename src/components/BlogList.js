import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function BlogList() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await API.get("blogs/");
      setBlogs(res.data);
    } catch (err) {
      console.error("Error fetching blogs", err);
    }
  };

  return (
    <div>
      <h2>All Blogs</h2>
      <Link to="/create">+ Create Blog</Link> | <Link to="/login">Login</Link>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <Link to={`/blog/${blog.id}`}>
              <h3>{blog.title}</h3>
            </Link>
            <p>By: {blog.author}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BlogList;
