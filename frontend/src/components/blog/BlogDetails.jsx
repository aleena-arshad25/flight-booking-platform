import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FaUser, FaCalendar, FaArrowLeft, FaShare, FaBookmark, FaTag, FaClock, FaEye, FaHeart } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../common/LoadingSpinner';
import './BlogDetails.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    fetchBlog();
    // Check if bookmarked
    const saved = JSON.parse(localStorage.getItem('bookmarkedBlogs') || '[]');
    setIsBookmarked(saved.includes(parseInt(id)));
  }, [id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/blogs/${id}`);
      if (response.data.success) {
        setBlog(response.data.data);
      } else {
        setError('Blog not found');
      }
    } catch (err) {
      console.error('Error fetching blog:', err);
      setError('Failed to load blog');
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog?.title,
        text: blog?.excerpt,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const handleBookmark = () => {
    const saved = JSON.parse(localStorage.getItem('bookmarkedBlogs') || '[]');
    if (isBookmarked) {
      const newSaved = saved.filter(id => id !== parseInt(id));
      localStorage.setItem('bookmarkedBlogs', JSON.stringify(newSaved));
      setIsBookmarked(false);
      toast.info('Removed from bookmarks');
    } else {
      saved.push(parseInt(id));
      localStorage.setItem('bookmarkedBlogs', JSON.stringify(saved));
      setIsBookmarked(true);
      toast.success('Bookmarked!');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return (
    <div className="blog-error-container">
      <div className="error-card">
        <h2>📝 Blog Not Found</h2>
        <p>{error}</p>
        <Link to="/blog" className="btn btn-primary">
          <FaArrowLeft /> Back to Blogs
        </Link>
      </div>
    </div>
  );
  if (!blog) return <div className="blog-error-container"><p>Blog not found</p></div>;

  return (
    <div className="blog-details-container">
      <div className="blog-details-header">
        <Link to="/blog" className="back-link">
          <FaArrowLeft /> Back to Blogs
        </Link>
        <div className="blog-actions">
          <button className={`action-btn ${isBookmarked ? 'bookmarked' : ''}`} onClick={handleBookmark}>
            <FaBookmark /> {isBookmarked ? 'Saved' : 'Save'}
          </button>
          <button className="action-btn" onClick={handleShare}>
            <FaShare /> Share
          </button>
        </div>
      </div>

      <div className="blog-details-hero">
        <img src={blog.image} alt={blog.title} className="blog-details-image" />
        <div className="blog-details-overlay">
          <span className="blog-category"><FaTag /> {blog.category}</span>
          <h1>{blog.title}</h1>
          <div className="blog-meta">
            <span><FaUser /> {blog.author}</span>
            <span><FaCalendar /> {blog.date}</span>
            <span><FaClock /> 5 min read</span>
            <span><FaEye /> 1.2K views</span>
          </div>
        </div>
      </div>

      <div className="blog-details-body">
        <div className="blog-content">
          <div className="blog-intro">
            <p>{blog.content}</p>
            <p>{blog.content}</p>
          </div>
          
          <div className="blog-highlights">
            <h3>✨ Highlights</h3>
            <ul>
              <li>✓ {blog.category} travel guide</li>
              <li>✓ Expert tips and recommendations</li>
              <li>✓ Insider secrets from local experts</li>
              <li>✓ Best time to visit and weather guide</li>
            </ul>
          </div>

          <div className="blog-full-content">
            <p>{blog.content}</p>
            <p>{blog.content}</p>
            <p>{blog.content}</p>
          </div>

          <div className="blog-tags-bottom">
            <span className="tag">#{blog.category}</span>
            <span className="tag">#Travel</span>
            <span className="tag">#Adventure</span>
            <span className="tag">#Explore</span>
          </div>
        </div>

        <div className="blog-sidebar">
          <div className="blog-author-card">
            <h3>About the Author</h3>
            <div className="author-info">
              <img src={`https://ui-avatars.com/api/?name=${blog.author}&background=667eea&color=fff&size=80`} alt={blog.author} />
              <div>
                <h4>{blog.author}</h4>
                <p>✈️ Travel Writer & Explorer</p>
                <p className="author-bio">Passionate about discovering hidden gems and sharing travel stories</p>
              </div>
            </div>
          </div>

          <div className="blog-tags">
            <h3>📂 Categories</h3>
            <div className="tags-list">
              <span className="tag">{blog.category}</span>
              <span className="tag">Travel</span>
              <span className="tag">Adventure</span>
              <span className="tag">Culture</span>
              <span className="tag">Food</span>
            </div>
          </div>

          <div className="blog-related">
            <h3>📖 Related Posts</h3>
            <div className="related-item">
              <span>🌍 Top 10 Beaches in the World</span>
            </div>
            <div className="related-item">
              <span>🗺️ Travel Photography Tips</span>
            </div>
            <div className="related-item">
              <span>🏔️ Mountain Adventures Guide</span>
            </div>
          </div>

          <Link to="/blog" className="btn btn-secondary read-more-btn">
            <FaArrowLeft /> Read More Articles
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;