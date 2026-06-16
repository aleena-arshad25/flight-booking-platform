import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  FaPlane, FaClock, FaMapMarkerAlt, FaStar, FaCalendar, 
  FaUser, FaSuitcase, FaWifi, FaUtensils, FaBatteryFull,
  FaArrowLeft, FaTicketAlt, FaCheckCircle, FaTimesCircle
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../common/LoadingSpinner';
import './FlightDetails.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const FlightDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    fetchFlightDetails();
  }, [id]);

  const fetchFlightDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/flights`);
      const allFlights = response.data.data || [];
      const foundFlight = allFlights.find(f => (f._id || f.id) == id);
      
      if (foundFlight) {
        setFlight(foundFlight);
      } else {
        setError('Flight not found');
      }
    } catch (err) {
      console.error('Error fetching flight:', err);
      setError('Failed to load flight details');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    try {
      setBookingLoading(true);
      
      // Check if user is logged in
      const token = localStorage.getItem('token');
      if (!token) {
        toast.info('Please login to book this flight');
        navigate('/login');
        return;
      }

      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      // Get current date
      const today = new Date();
      const dateStr = today.toISOString().split('T')[0];
      
      const bookingData = {
        userId: user.id || 1,
        flightId: flight._id || flight.id || 1,
        user: user.name || 'Guest User',
        flight: flight.flightNumber || 'Unknown',
        date: dateStr,
        status: 'pending',
        amount: parseFloat(flight.price) || 0,
        passengers: 1
      };

      console.log('📝 Sending booking data:', bookingData);

      const response = await axios.post(`${API_URL}/bookings`, bookingData);
      
      console.log('📝 Booking response:', response.data);
      
      if (response.data.success) {
        toast.success('🎉 Booking confirmed successfully!');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        toast.error(response.data.message || 'Booking failed. Please try again.');
      }
    } catch (error) {
      console.error('❌ Booking error:', error);
      toast.error(error.response?.data?.message || 'Failed to book flight. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  const getAirlineLogo = (code) => {
    if (!code) return 'https://via.placeholder.com/80?text=Airline';
    return `https://airlinestream.dev/api/v1/logos/${code}/r/120x80.png`;
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '--:--';
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getDuration = (minutes) => {
    if (!minutes) return '0h 0m';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  if (loading) return <LoadingSpinner />;
  if (error) return (
    <div className="error-container">
      <h2>Oops!</h2>
      <p>{error}</p>
      <Link to="/flights/search" className="btn btn-primary">Back to Search</Link>
    </div>
  );
  if (!flight) return <div className="error-container"><p>Flight not found</p></div>;

  return (
    <div className="flight-details-container">
      <div className="flight-details-back">
        <Link to="/flights/search" className="back-link">
          <FaArrowLeft /> Back to Search
        </Link>
      </div>

      <div className="flight-details-card">
        <div className="flight-details-header">
          <div className="airline-header">
            <img 
              src={getAirlineLogo(flight.airlineCode)} 
              alt={flight.airline}
              className="airline-logo-large"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${flight.airline || 'Airline'}&background=667eea&color=fff&size=80`;
              }}
            />
            <div>
              <h1>{flight.airline}</h1>
              <p className="flight-number-detail">Flight {flight.flightNumber}</p>
            </div>
            <div className="flight-status-badge">
              <span className={`status-${flight.status || 'scheduled'}`}>
                {flight.status || 'Scheduled'}
              </span>
            </div>
          </div>
        </div>

        <div className="flight-route-details">
          <div className="route-points">
            <div className="departure-point">
              <h3>{flight.from}</h3>
              <p className="time">{formatTime(flight.departureTime)}</p>
              <p className="date">{formatDate(flight.departureTime)}</p>
            </div>

            <div className="route-line-detail">
              <div className="duration-detail">
                <FaClock />
                <span>{getDuration(flight.duration || 300)}</span>
              </div>
              <div className="stops-detail">
                <FaPlane />
                <span>{flight.stops === 0 ? 'Direct Flight' : `${flight.stops} Stop${flight.stops > 1 ? 's' : ''}`}</span>
              </div>
              <div className="line-detail"></div>
            </div>

            <div className="arrival-point">
              <h3>{flight.to}</h3>
              <p className="time">{formatTime(flight.arrivalTime)}</p>
              <p className="date">{formatDate(flight.arrivalTime)}</p>
            </div>
          </div>
        </div>

        <div className="flight-info-grid">
          <div className="info-card">
            <FaTicketAlt className="info-icon" />
            <div>
              <h4>Price</h4>
              <p className="price-large">${flight.price}</p>
              <small>per person</small>
            </div>
          </div>

          <div className="info-card">
            <FaUser className="info-icon" />
            <div>
              <h4>Available Seats</h4>
              <p>{flight.seats || 100}</p>
              <small>remaining</small>
            </div>
          </div>

          <div className="info-card">
            <FaStar className="info-icon" style={{ color: '#fbbf24' }} />
            <div>
              <h4>Rating</h4>
              <p>{flight.rating || 4.0} ⭐</p>
              <small>customer rating</small>
            </div>
          </div>

          <div className="info-card">
            <FaSuitcase className="info-icon" />
            <div>
              <h4>Baggage</h4>
              <p>23kg</p>
              <small>included</small>
            </div>
          </div>
        </div>

        <div className="flight-amenities">
          <h3>Amenities</h3>
          <div className="amenities-grid">
            <div className="amenity-item">
              <FaWifi />
              <span>WiFi</span>
            </div>
            <div className="amenity-item">
              <FaUtensils />
              <span>Meals</span>
            </div>
            <div className="amenity-item">
              <FaBatteryFull />
              <span>Power Outlets</span>
            </div>
            <div className="amenity-item">
              <FaClock />
              <span>Entertainment</span>
            </div>
          </div>
        </div>

        <div className="booking-section">
          <div className="booking-price-summary">
            <div className="price-breakdown">
              <span>Base Price</span>
              <span>${flight.price}</span>
            </div>
            <div className="price-breakdown">
              <span>Taxes & Fees</span>
              <span>${Math.round(flight.price * 0.15)}</span>
            </div>
            <div className="price-breakdown total">
              <span>Total</span>
              <span>${Math.round(flight.price * 1.15)}</span>
            </div>
          </div>
          <button 
            className="btn-book-now"
            onClick={handleBooking}
            disabled={bookingLoading}
          >
            {bookingLoading ? 'Booking...' : 'Book Now'}
          </button>
          <p className="booking-note">
            <FaCheckCircle className="check-icon" /> Free cancellation within 24 hours
          </p>
        </div>
      </div>
    </div>
  );
};

export default FlightDetails;