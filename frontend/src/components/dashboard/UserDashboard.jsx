import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { FaUser, FaPlane, FaTicketAlt, FaHeart, FaCog, FaBook, FaCalendarAlt } from 'react-icons/fa';
import LoadingSpinner from '../common/LoadingSpinner';
import './UserDashboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const UserDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings`);
      setBookings(response.data.data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const stats = {
    totalBookings: bookings.length,
    upcomingTrips: bookings.filter(b => b.status === 'confirmed').length,
    wishlist: 3,
    savedFlights: 2,
  };

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <div className="user-greeting">
          <h1>Welcome back, {user?.name || 'Traveler'}! ✈️</h1>
          <p>Here's your travel summary</p>
        </div>
        <Link to="/profile" className="btn btn-secondary">
          <FaCog /> Edit Profile
        </Link>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card blue">
          <FaTicketAlt className="stat-icon" />
          <div>
            <h3>{stats.totalBookings}</h3>
            <p>Total Bookings</p>
          </div>
        </div>
        <div className="stat-card green">
          <FaCalendarAlt className="stat-icon" />
          <div>
            <h3>{stats.upcomingTrips}</h3>
            <p>Upcoming Trips</p>
          </div>
        </div>
        <div className="stat-card purple">
          <FaHeart className="stat-icon" />
          <div>
            <h3>{stats.wishlist}</h3>
            <p>Wishlist Items</p>
          </div>
        </div>
        <div className="stat-card orange">
          <FaPlane className="stat-icon" />
          <div>
            <h3>{stats.savedFlights}</h3>
            <p>Saved Flights</p>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/flights/search" className="action-card">
          <FaPlane /> Search Flights
        </Link>
        <Link to="/bookings" className="action-card">
          <FaBook /> My Bookings
        </Link>
        <Link to="/wishlist" className="action-card">
          <FaHeart /> Wishlist
        </Link>
        <Link to="/profile" className="action-card">
          <FaUser /> Profile
        </Link>
      </div>

      <div className="recent-bookings">
        <h3>Recent Bookings</h3>
        {bookings.length === 0 ? (
          <p className="no-bookings">No bookings yet. Start your journey!</p>
        ) : (
          bookings.slice(0, 3).map(booking => (
            <div key={booking.id} className="booking-item">
              <div className="booking-info">
                <span className="booking-flight">{booking.flight}</span>
                <span className="booking-date">{booking.date}</span>
                <span className={`booking-status status-${booking.status}`}>{booking.status}</span>
              </div>
              <Link to={`/booking/${booking.id}`} className="booking-link">View</Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UserDashboard;