import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaNewspaper, FaUser, FaCalendar, FaEye, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../common/LoadingSpinner';
import './BlogList.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/blogs`);
      setBlogs(response.data.data || []);
    } catch (error) {
      console.error('Error fetching blogs:', error);
      toast.error('Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
  if (!window.confirm('Are you sure you want to delete this blog post?')) return;
  
  try {
    setLoading(true);
    const response = await axios.delete(`${API_URL}/blogs/${id}`);
    if (response.data.success) {
      toast.success('Blog deleted successfully!');
      await fetchBlogs();
    } else {
      toast.error(response.data.message || 'Failed to delete blog');
    }
  } catch (error) {
    console.error('Delete error:', error);
    toast.error(error.response?.data?.message || 'Failed to delete blog');
  } finally {
    setLoading(false);
  }
};
  const handleCreateBlog = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const response = await axios.post(`${API_URL}/blogs`, data);
      if (response.data.success) {
        toast.success('Blog post created!');
        setShowModal(false);
        fetchBlogs();
      }
    } catch (error) {
      toast.error('Failed to create blog');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="blog-container">
      <div className="blog-header">
        <div>
          <h1><FaNewspaper /> Travel Blog</h1>
          <p>Read the latest travel news and tips</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditingBlog(null); setShowModal(true); }}>
          <FaPlus /> Write New Post
        </button>
      </div>

      <div className="blog-grid">
        {blogs.map(blog => (
          <div key={blog._id || blog.id} className="blog-card">
            <img src={blog.image} alt={blog.title} className="blog-image" />
            <div className="blog-content">
              <span className="blog-category">{blog.category}</span>
              <h3>{blog.title}</h3>
              <p className="blog-excerpt">{blog.excerpt}</p>
              <div className="blog-meta">
                <span><FaUser /> {blog.author}</span>
                <span><FaCalendar /> {blog.date}</span>
              </div>
              <div className="blog-actions">
                <Link to={`/blog/${blog._id || blog.id}`} className="btn btn-secondary btn-sm">
                  <FaEye /> Read More
                </Link>
                <button className="btn btn-secondary btn-sm" onClick={() => { setEditingBlog(blog); setShowModal(true); }}>
                  <FaEdit />
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(blog._id || blog.id)}>
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{editingBlog ? 'Edit Blog Post' : 'Create New Blog Post'}</h2>
            <form onSubmit={handleCreateBlog}>
              <div className="form-group">
                <label>Title</label>
                <input type="text" name="title" defaultValue={editingBlog?.title || ''} placeholder="Blog title" required />
              </div>
              <div className="form-group">
                <label>Author</label>
                <input type="text" name="author" defaultValue={editingBlog?.author || ''} placeholder="Author name" />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input type="text" name="category" defaultValue={editingBlog?.category || 'Travel Tips'} placeholder="Category" />
              </div>
              <div className="form-group">
                <label>Excerpt</label>
                <textarea name="excerpt" defaultValue={editingBlog?.excerpt || ''} placeholder="Short summary..." rows="2"></textarea>
              </div>
              <div className="form-group">
                <label>Content</label>
                <textarea name="content" defaultValue={editingBlog?.content || ''} placeholder="Full content..." rows="4"></textarea>
              </div>
              <div className="form-group">
                <label>Image URL</label>
                <input type="text" name="image" defaultValue={editingBlog?.image || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800'} placeholder="Image URL" />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingBlog ? 'Update' : 'Publish'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogList;