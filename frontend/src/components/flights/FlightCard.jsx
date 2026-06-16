import React from 'react';
import { Link } from 'react-router-dom';
import { FaClock, FaPlane, FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import './FlightCard.css';

const FlightCard = ({ flight }) => {
  const formatTime = (date) => {
    if (!date) return '--:--';
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getDuration = (minutes) => {
    if (!minutes) return '0h 0m';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  // Get airline logo from multiple sources
  const getAirlineLogo = (code) => {
    if (!code) return 'https://via.placeholder.com/50?text=Airline';
    
    // Try multiple logo sources
    const logoUrl = `https://airlinestream.dev/api/v1/logos/${code}/s/64x64.png`;
    return logoUrl;
  };

  return (
    <div className="flight-card">
      <div className="flight-card-header">
        <div className="airline-info">
          <img
            src={getAirlineLogo(flight.airlineCode)}
            alt={flight.airline}
            className="airline-logo"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://ui-avatars.com/api/?name=${flight.airline || 'Airline'}&background=667eea&color=fff&size=50`;
            }}
          />
          <div className="airline-details">
            <span className="airline-name">{flight.airline}</span>
            <span className="flight-number">{flight.flightNumber}</span>
          </div>
        </div>
        <div className="flight-rating">
          <FaStar className="star-icon" />
          <span className="rating-value">{flight.rating || 4.5}</span>
        </div>
      </div>

      <div className="flight-card-body">
        <div className="flight-route">
          <div className="departure-info">
            <div className="time">{formatTime(flight.departureTime)}</div>
            <div className="date">{formatDate(flight.departureTime)}</div>
            <div className="airport">
              <FaMapMarkerAlt className="location-icon" />
              {flight.from}
            </div>
          </div>

          <div className="flight-duration">
            <div className="duration-line">
              <div className="duration-text">{getDuration(flight.duration || 300)}</div>
              <div className="stop-text">
                {flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
              </div>
            </div>
            <FaPlane className="plane-icon" />
          </div>

          <div className="arrival-info">
            <div className="time">{formatTime(flight.arrivalTime)}</div>
            <div className="date">{formatDate(flight.arrivalTime)}</div>
            <div className="airport">
              <FaMapMarkerAlt className="location-icon" />
              {flight.to}
            </div>
          </div>
        </div>

        <div className="flight-card-footer">
          <div className="price-info">
            <span className="price-amount">${flight.price}</span>
            <span className="price-label">per person</span>
          </div>
          <div className="cabin-availability">
            <span className={`cabin-status ${flight.seats > 0 ? 'available' : 'sold-out'}`}>
              {flight.seats > 0 ? `${flight.seats} seats left` : 'Sold Out'}
            </span>
          </div>
          <Link to={`/flights/${flight._id || flight.id}`} className="view-btn">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FlightCard;