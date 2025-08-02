import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function BlogForm({ editMode = false }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [blog, setBlog] = useState({ title: "", content: "" });

  useEffect(() => {
    if (editMode) {
      API.get(`blogs/${id}/`)
        .then((res) => setBlog(res.data))
        .catch((err) => console.error(err));
    }
  }, [editMode, id]);

  const handleChange = (e) => {
    setBlog({ ...blog, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await API.put(`blogs/${id}/`, blog);
      } else {
        await API.post("blogs/", blog);
      }
      navigate("/");
    } catch (err) {
      alert("You must be logged in and own this blog to perform this action.");
    }
  };

  return (
    <div>
      <h2>{editMode ? "Edit" : "Create"} Blog</h2>
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={blog.title} onChange={handleChange} required />
        <textarea name="content" placeholder="Content" value={blog.content} onChange={handleChange} required />
        <button type="submit">{editMode ? "Update" : "Create"}</button>
      </form>
    </div>
  );
}

export default BlogForm;
