import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  FaPlane, FaClock, FaMapMarkerAlt, FaStar, FaChevronDown, FaChevronUp,
  FaSearch, FaFilter, FaSortAmountDown, FaDollarSign, FaClock as FaTime
} from 'react-icons/fa';  // ← Added more icons
import LoadingSpinner from '../common/LoadingSpinner';
import './FlightResults.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const FlightResults = () => {
  const location = useLocation();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedFlight, setExpandedFlight] = useState(null);
  const [filters, setFilters] = useState({
    sortBy: 'price',
    maxPrice: 2000,
    stops: 'all'
  });

  const searchParams = new URLSearchParams(location.search);
  const from = searchParams.get('from') || '';
  const to = searchParams.get('to') || '';
  const departureDate = searchParams.get('departureDate') || new Date().toISOString().split('T')[0];

  useEffect(() => {
    fetchFlights();
  }, [location.search]);

  const fetchFlights = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {};
      if (from) params.from = from;
      if (to) params.to = to;
      
      console.log('🔍 Fetching flights with params:', params);
      
      const response = await axios.get(`${API_URL}/flights/search`, { params });
      
      console.log('📊 Response data:', response.data);
      
      if (response.data.success) {
        setFlights(response.data.data || []);
      } else {
        setError('No flights found');
      }
    } catch (err) {
      console.error('❌ Error fetching flights:', err);
      setError('Failed to load flights. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '--:--';
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDuration = (minutes) => {
    if (!minutes) return '0h 0m';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getAirlineLogo = (code) => {
    if (!code) return 'https://via.placeholder.com/45?text=✈️';
    return `https://airlinestream.dev/api/v1/logos/${code}/s/64x64.png`;
  };

  const getFilteredFlights = () => {
    let filtered = [...flights];

    if (filters.maxPrice) {
      filtered = filtered.filter(f => f.price <= filters.maxPrice);
    }

    if (filters.stops !== 'all') {
      filtered = filtered.filter(f => f.stops === parseInt(filters.stops));
    }

    if (filters.sortBy === 'price') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'duration') {
      filtered.sort((a, b) => (a.duration || 0) - (b.duration || 0));
    } else if (filters.sortBy === 'rating') {
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return filtered;
  };

  const filteredFlights = getFilteredFlights();

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-container"><p>{error}</p><button onClick={fetchFlights}>Try Again</button></div>;

  return (
    <div className="flight-results-modern">
      <div className="results-header">
        <h1><FaPlane /> Flights from {from || 'Anywhere'} to {to || 'Everywhere'}</h1>
        <p><FaClock /> {filteredFlights.length} flights found • {departureDate}</p>
      </div>

      <div className="results-layout">
        <aside className="filters-sidebar-modern">
          <div className="filter-card">
            <h3><FaFilter /> Filters</h3>
            
            <div className="filter-group">
              <label><FaSortAmountDown /> Sort By</label>
              <select value={filters.sortBy} onChange={(e) => setFilters({...filters, sortBy: e.target.value})}>
                <option value="price">Price: Low to High</option>
                <option value="duration">Duration: Shortest</option>
                <option value="rating">Rating: Highest</option>
              </select>
            </div>

            <div className="filter-group">
              <label><FaDollarSign /> Max Price: ${filters.maxPrice}</label>
              <input
                type="range"
                min="100"
                max="2000"
                step="50"
                value={filters.maxPrice}
                onChange={(e) => setFilters({...filters, maxPrice: parseInt(e.target.value)})}
              />
            </div>

            <div className="filter-group">
              <label><FaPlane /> Stops</label>
              <select value={filters.stops} onChange={(e) => setFilters({...filters, stops: e.target.value})}>
                <option value="all">All</option>
                <option value="0">Direct</option>
                <option value="1">1 Stop</option>
                <option value="2">2+ Stops</option>
              </select>
            </div>
          </div>
        </aside>

        <main className="results-main-modern">
          {filteredFlights.length === 0 ? (
            <div className="no-results">
              <h3><FaSearch /> No flights found</h3>
              <p>Try adjusting your search criteria or filters</p>
              <Link to="/flights/search" className="btn btn-primary">Search Again</Link>
            </div>
          ) : (
            filteredFlights.map((flight) => (
              <div key={flight._id || flight.id} className="flight-card-modern">
                <div className="flight-card-top">
                  <div className="flight-airline">
                    <img 
                      src={getAirlineLogo(flight.airlineCode)} 
                      alt={flight.airline}
                      className="airline-logo-small"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/45?text=✈️';
                      }}
                    />
                    <div>
                      <div className="airline-name"><FaPlane /> {flight.airline || 'Airline'}</div>
                      <div className="flight-number">✈️ {flight.flightNumber}</div>
                    </div>
                  </div>

                  <div className="flight-route-modern">
                    <div className="route-point">
                      <div className="time"><FaClock /> {formatTime(flight.departureTime)}</div>
                      <div className="airport-code"><FaMapMarkerAlt /> {flight.from}</div>
                    </div>
                    <div className="route-line">
                      <div className="duration"><FaTime /> {formatDuration(flight.duration || 300)}</div>
                      <div className="stops">{flight.stops === 0 ? '🛫 Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}</div>
                      <div className="line"></div>
                    </div>
                    <div className="route-point">
                      <div className="time"><FaClock /> {formatTime(flight.arrivalTime)}</div>
                      <div className="airport-code"><FaMapMarkerAlt /> {flight.to}</div>
                    </div>
                  </div>

                  <div className="flight-price-modern">
                    <div className="price"><FaDollarSign /> {flight.price}</div>
                    <div className="price-label">per person</div>
                    <Link to={`/flights/${flight._id || flight.id}`} className="book-btn">
                      <FaPlane /> View Details
                    </Link>
                  </div>
                </div>

                <button 
                  className="expand-btn"
                  onClick={() => setExpandedFlight(expandedFlight === (flight._id || flight.id) ? null : (flight._id || flight.id))}
                >
                  {expandedFlight === (flight._id || flight.id) ? '▲ Hide Details' : '▼ Show Details'}
                </button>

                {expandedFlight === (flight._id || flight.id) && (
                  <div className="flight-details-expanded">
                    <div className="detail-grid">
                      <div className="detail-item">
                        <span className="detail-label"><FaPlane /> Airline</span>
                        <span className="detail-value">{flight.airline}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">✈️ Flight Number</span>
                        <span className="detail-value">{flight.flightNumber}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label"><FaClock /> Duration</span>
                        <span className="detail-value">{formatDuration(flight.duration || 300)}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">🛬 Stops</span>
                        <span className="detail-value">{flight.stops === 0 ? 'Direct' : `${flight.stops} stops`}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">💺 Available Seats</span>
                        <span className="detail-value">{flight.seats || 100}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label"><FaStar /> Rating</span>
                        <span className="detail-value">⭐ {flight.rating || 4.0}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </main>
      </div>
    </div>
  );
};

export default FlightResults;