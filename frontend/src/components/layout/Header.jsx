import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaUser, FaSignOutAlt, FaCog, FaBook, FaHeart, FaUserShield, FaSearch } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/flights/results?from=${searchQuery}`);
    }
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            <span className="logo-icon">✈️</span>
            <span className="logo-text">SkyVoyager</span>
          </Link>

          <div className="nav-links">
            <Link to="/flights/search" className="nav-link">Flights</Link>
            <Link to="/airlines" className="nav-link">Airlines</Link>
            <Link to="/destinations" className="nav-link">Destinations</Link>
            <Link to="/blog" className="nav-link">Blog</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>

          <div className="nav-actions">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-btn"><FaSearch /></button>
            </form>

            {isAuthenticated ? (
              <div className="user-menu">
                <button
                  className="user-menu-toggle"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <img
                    src={user?.profilePicture || `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=667eea&color=fff&size=100`}
                    alt={user?.name}
                    className="user-avatar"
                  />
                  <span className="user-name">{user?.name}</span>
                </button>

                {isDropdownOpen && (
                  <div className="dropdown-menu">
                    <div className="dropdown-header">
                      <strong>{user?.name}</strong>
                      <span className="user-email">{user?.email}</span>
                    </div>
                    <div className="dropdown-divider"></div>
                    <Link to="/dashboard" className="dropdown-item"><FaUser /> Dashboard</Link>
                    <Link to="/profile" className="dropdown-item"><FaCog /> Profile</Link>
                    <Link to="/bookings" className="dropdown-item"><FaBook /> My Bookings</Link>
                    <Link to="/wishlist" className="dropdown-item"><FaHeart /> Wishlist</Link>
                    {isAdmin && (
                      <>
                        <div className="dropdown-divider"></div>
                        <Link to="/admin" className="dropdown-item admin"><FaUserShield /> Admin Panel</Link>
                      </>
                    )}
                    <div className="dropdown-divider"></div>
                    <button onClick={handleLogout} className="dropdown-item logout"><FaSignOutAlt /> Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="btn btn-outline">Login</Link>
                <Link to="/register" className="btn btn-primary">Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;