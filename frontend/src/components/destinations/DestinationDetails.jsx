import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  FaMapMarkerAlt, FaStar, FaPlane, FaHotel, FaUtensils, FaCamera, 
  FaArrowLeft, FaGlobe, FaClock, FaMoneyBillWave, FaLanguage,
  FaSun, FaUmbrella, FaWifi, FaSwimmingPool, FaSpa, FaShoppingBag
} from 'react-icons/fa';
import LoadingSpinner from '../common/LoadingSpinner';
import './DestinationDetails.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const DestinationDetails = () => {
  const { id } = useParams();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDestination();
  }, [id]);

  const fetchDestination = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/destinations/${id}`);
      if (response.data.success) {
        setDestination(response.data.data);
      } else {
        setError('Destination not found');
      }
    } catch (err) {
      console.error('Error fetching destination:', err);
      setError('Failed to load destination');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) return (
    <div className="destination-error-container">
      <div className="error-card">
        <div className="error-icon">🌍</div>
        <h2>Destination Not Found</h2>
        <p>Sorry, we couldn't find the destination you're looking for.</p>
        <Link to="/destinations" className="btn btn-primary">
          <FaArrowLeft /> Back to Destinations
        </Link>
      </div>
    </div>
  );
  if (!destination) return <div className="destination-error-container"><p>Destination not found</p></div>;

  return (
    <div className="destination-details-container">
      <div className="destination-details-back">
        <Link to="/destinations" className="back-link">
          <FaArrowLeft /> Back to Destinations
        </Link>
      </div>

      <div className="destination-hero">
        <img src={destination.image} alt={destination.name} className="destination-hero-image" />
        <div className="destination-hero-overlay">
          <div className="destination-hero-content">
            <h1>{destination.name}</h1>
            <p><FaMapMarkerAlt /> {destination.country}</p>
            <div className="destination-hero-meta">
              <span><FaStar /> {destination.rating}</span>
              <span><FaPlane /> {destination.flightCount || destination.flights || 0} flights</span>
              <span>From ${destination.price}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="destination-content">
        <div className="destination-info">
          <h2>About {destination.name}</h2>
          <p>{destination.description || `${destination.name} is a beautiful destination in ${destination.country}. Known for its stunning landscapes, rich cultural heritage, and warm hospitality.`}</p>
          
          <div className="destination-highlights">
            <div className="highlight-item">
              <FaCamera />
              <span>Beautiful Scenery</span>
            </div>
            <div className="highlight-item">
              <FaUtensils />
              <span>Great Cuisine</span>
            </div>
            <div className="highlight-item">
              <FaHotel />
              <span>Luxury Hotels</span>
            </div>
            <div className="highlight-item">
              <FaGlobe />
              <span>Rich Culture</span>
            </div>
            <div className="highlight-item">
              <FaSun />
              <span>Perfect Weather</span>
            </div>
            <div className="highlight-item">
              <FaShoppingBag />
              <span>Great Shopping</span>
            </div>
          </div>

          <div className="destination-tips">
            <h3>Travel Information</h3>
            <div className="tips-grid">
              <div className="tip-item">
                <FaClock className="tip-icon" />
                <div>
                  <strong>Best Time to Visit</strong>
                  <p>{destination.bestTime || 'Year-round destination'}</p>
                </div>
              </div>
              <div className="tip-item">
                <FaLanguage className="tip-icon" />
                <div>
                  <strong>Language</strong>
                  <p>{destination.language || 'Local language'}</p>
                </div>
              </div>
              <div className="tip-item">
                <FaMoneyBillWave className="tip-icon" />
                <div>
                  <strong>Currency</strong>
                  <p>{destination.currency || 'Local currency'}</p>
                </div>
              </div>
              <div className="tip-item">
                <FaMapMarkerAlt className="tip-icon" />
                <div>
                  <strong>Airport Code</strong>
                  <p>{destination.code}</p>
                </div>
              </div>
              <div className="tip-item">
                <FaUmbrella className="tip-icon" />
                <div>
                  <strong>Weather</strong>
                  <p>🌤️ Average 25°C</p>
                </div>
              </div>
              <div className="tip-item">
                <FaSwimmingPool className="tip-icon" />
                <div>
                  <strong>Activities</strong>
                  <p>Sightseeing, Shopping, Dining</p>
                </div>
              </div>
            </div>
          </div>

          {destination.flightList && destination.flightList.length > 0 && (
            <div className="destination-flights">
              <h3>Popular Flights to {destination.name}</h3>
              <div className="flight-list">
                {destination.flightList.map((flight, index) => (
                  <div key={index} className="flight-item">
                    <span className="flight-airline"><FaPlane /> {flight.airline}</span>
                    <span className="flight-route">{flight.from} → {flight.to}</span>
                    <span className="flight-price">${flight.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="destination-sidebar">
          <div className="destination-card">
            <h3>Quick Info</h3>
            <div className="info-row">
              <span>Country</span>
              <span>{destination.country}</span>
            </div>
            <div className="info-row">
              <span>Airport Code</span>
              <span>{destination.code}</span>
            </div>
            <div className="info-row">
              <span>Average Price</span>
              <span>${destination.price}</span>
            </div>
            <div className="info-row">
              <span>Rating</span>
              <span>⭐ {destination.rating}</span>
            </div>
            <div className="info-row">
              <span>Flights</span>
              <span>{destination.flightCount || destination.flights || 0} available</span>
            </div>
            <div className="info-row">
              <span>Best Season</span>
              <span>{destination.bestTime || 'Spring - Fall'}</span>
            </div>
            <div className="info-row">
              <span>Language</span>
              <span>{destination.language || 'Local'}</span>
            </div>
            <Link to="/flights/search" className="btn btn-primary book-now-btn">
              <FaPlane /> Book Flights
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;