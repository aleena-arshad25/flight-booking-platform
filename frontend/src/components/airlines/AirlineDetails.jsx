import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FaPlane, FaMapMarkerAlt, FaStar, FaGlobe, FaBuilding, FaCalendar, FaUsers, FaArrowLeft, FaHeart, FaRegHeart } from 'react-icons/fa';
import { toast } from 'react-toastify';
import LoadingSpinner from '../common/LoadingSpinner';
import './AirlineDetails.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AirlineDetails = () => {
  const { id } = useParams();
  const [airline, setAirline] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    fetchAirlineDetails();
    // Check if user is following this airline
    const following = localStorage.getItem(`following_${id}`);
    setIsFollowing(following === 'true');
  }, [id]);

  const fetchAirlineDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/airlines/${id}`);
      if (response.data.success) {
        setAirline(response.data.data);
      } else {
        setError('Airline not found');
      }
    } catch (err) {
      console.error('Error fetching airline:', err);
      setError('Failed to load airline details');
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = () => {
    const newStatus = !isFollowing;
    setIsFollowing(newStatus);
    localStorage.setItem(`following_${id}`, String(newStatus));
    toast.success(newStatus ? `Now following ${airline?.name}! ✈️` : `Unfollowed ${airline?.name}`);
  };

  const getAirlineLogo = (code) => {
    if (!code) return 'https://via.placeholder.com/150?text=Airline';
    return `https://airlinestream.dev/api/v1/logos/${code}/r/350x150.png`;
  };

  if (loading) return <LoadingSpinner />;
  if (error) return (
    <div className="error-container">
      <h2>Oops!</h2>
      <p>{error}</p>
      <Link to="/airlines" className="btn btn-primary">Back to Airlines</Link>
    </div>
  );
  if (!airline) return <div className="error-container"><p>Airline not found</p></div>;

  return (
    <div className="airline-details-container">
      <div className="airline-details-back">
        <Link to="/airlines" className="back-link">
          <FaArrowLeft /> Back to Airlines
        </Link>
      </div>

      <div className="airline-details-card">
        <div className="airline-header">
          <div className="airline-logo-wrapper">
            <img 
              src={getAirlineLogo(airline.code)} 
              alt={airline.name}
              className="airline-detail-logo"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${airline.name || 'Airline'}&background=667eea&color=fff&size=150`;
              }}
            />
          </div>
          <div className="airline-header-info">
            <h1>{airline.name}</h1>
            <p className="airline-code-detail">Code: <strong>{airline.code}</strong></p>
            <div className="airline-tags">
              <span className="tag"><FaGlobe /> {airline.country || 'Global'}</span>
              {airline.alliance && airline.alliance !== 'none' && (
                <span className="tag alliance">{airline.alliance}</span>
              )}
            </div>
          </div>
        </div>

        <div className="airline-stats">
          <div className="stat-box">
            <FaPlane className="stat-icon" />
            <div>
              <h3>{airline.totalFlights || 0}</h3>
              <p>Total Flights</p>
            </div>
          </div>
          <div className="stat-box">
            <FaMapMarkerAlt className="stat-icon" />
            <div>
              <h3>{airline.destinations || 0}</h3>
              <p>Destinations</p>
            </div>
          </div>
          <div className="stat-box">
            <FaBuilding className="stat-icon" />
            <div>
              <h3>{airline.fleet || 0}</h3>
              <p>Fleet Size</p>
            </div>
          </div>
          <div className="stat-box">
            <FaCalendar className="stat-icon" />
            <div>
              <h3>{airline.founded || 'N/A'}</h3>
              <p>Founded</p>
            </div>
          </div>
          <div className="stat-box">
            <FaStar className="stat-icon" style={{ color: '#fbbf24' }} />
            <div>
              <h3>{airline.rating || '4.5'}</h3>
              <p>Rating</p>
            </div>
          </div>
        </div>

        <div className="airline-info-grid">
          <div className="info-card">
            <h4>Hub</h4>
            <p>{airline.hub || 'Multiple Hubs'}</p>
          </div>
          <div className="info-card">
            <h4>Alliance</h4>
            <p>{airline.alliance && airline.alliance !== 'none' ? airline.alliance : 'Independent'}</p>
          </div>
          <div className="info-card">
            <h4>Country</h4>
            <p>{airline.country || 'Global'}</p>
          </div>
          <div className="info-card">
            <h4>Rating</h4>
            <p>⭐ {airline.rating || '4.5'}</p>
          </div>
        </div>

        <div className="airline-routes">
          <h3>Popular Routes</h3>
          <div className="routes-grid">
            {airline.routes?.slice(0, 6).map((route, index) => (
              <div key={index} className="route-item">
                <span className="route-from">{route.from}</span>
                <span className="route-arrow">→</span>
                <span className="route-to">{route.to}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="airline-actions">
          <Link to="/flights/search" className="btn btn-primary">
            <FaPlane /> Search Flights
          </Link>
          <button className={`btn ${isFollowing ? 'btn-following' : 'btn-secondary'}`} onClick={handleFollow}>
            {isFollowing ? <FaHeart /> : <FaRegHeart />} 
            {isFollowing ? ' Following' : ' Follow Airline'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AirlineDetails;