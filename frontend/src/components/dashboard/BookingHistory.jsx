import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaEye, FaTicketAlt, FaCalendar, FaUser, FaPlane, FaArrowLeft } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../common/LoadingSpinner';
import './BookingHistory.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/bookings`);
      setBookings(response.data.data || []);
    } catch (err) {
      setError('Failed to load bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (booking) => {
    // Toggle expanded view
    setSelectedBooking(selectedBooking === booking ? null : booking);
  };

  // Get user from localStorage
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-container"><p>{error}</p><button onClick={fetchBookings}>Try Again</button></div>;

  return (
    <div className="booking-history-container">
      <div className="booking-history-header">
        <h1><FaTicketAlt /> My Booking History</h1>
        <p>View all your flight bookings</p>
      </div>

      {bookings.length === 0 ? (
        <div className="no-bookings">
          <FaTicketAlt className="empty-icon" />
          <h3>No Bookings Yet</h3>
          <p>Start your journey by booking a flight!</p>
          <Link to="/flights/search" className="btn btn-primary">Search Flights</Link>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <div key={booking._id || booking.id} className="booking-card">
              <div className="booking-card-header">
                <div className="booking-id">
                  <FaTicketAlt />
                  <span>Booking #{booking._id?.slice(-6) || booking.id}</span>
                </div>
                <span className={`booking-status status-${booking.status}`}>
                  {booking.status}
                </span>
              </div>
              <div className="booking-card-body">
                <div className="booking-route">
                  <div className="route-info">
                    <FaPlane className="route-icon" />
                    <span className="route-text">{booking.flight}</span>
                  </div>
                  <div className="booking-meta">
                    <span><FaUser /> {booking.user}</span>
                    <span><FaCalendar /> {booking.date}</span>
                    <span className="booking-amount">${booking.amount}</span>
                  </div>
                </div>
              </div>
              <div className="booking-card-footer">
                <button className="btn btn-secondary btn-sm" onClick={() => handleViewDetails(booking)}>
                  <FaEye /> View Details
                </button>
                <Link 
                  to={`/flights/search`} 
                  className="btn btn-primary btn-sm"
                  style={{ marginLeft: '8px' }}
                >
                  <FaPlane /> Book Another
                </Link>
              </div>

              {selectedBooking === booking && (
                <div className="booking-details-expanded">
                  <div className="detail-grid">
                    <div className="detail-item">
                      <span className="detail-label">Booking ID</span>
                      <span className="detail-value">{booking._id || booking.id}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">User</span>
                      <span className="detail-value">{booking.user}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Flight</span>
                      <span className="detail-value">{booking.flight}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Date</span>
                      <span className="detail-value">{booking.date}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Status</span>
                      <span className="detail-value">{booking.status}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Amount</span>
                      <span className="detail-value">${booking.amount}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Passengers</span>
                      <span className="detail-value">{booking.passengers || 1}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Created</span>
                      <span className="detail-value">{new Date(booking.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingHistory;