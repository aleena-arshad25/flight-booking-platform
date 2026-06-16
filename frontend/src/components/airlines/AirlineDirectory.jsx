import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaSearch, FaPlane, FaGlobe, FaStar } from 'react-icons/fa';
import LoadingSpinner from '../common/LoadingSpinner';
import './AirlineDirectory.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AirlineDirectory = () => {
  const [airlines, setAirlines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchAirlines();
  }, []);

  const fetchAirlines = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/flights/airlines`);
      setAirlines(response.data.data || []);
    } catch (error) {
      console.error('Error fetching airlines:', error);
      // Set default airlines if API fails
      setAirlines([
        { id: 1, name: 'American Airlines', code: 'AA', logo: 'https://airlinestream.dev/api/v1/logos/AA/s/64x64.png', country: 'USA', alliance: 'oneworld' },
        { id: 2, name: 'Delta Airlines', code: 'DL', logo: 'https://airlinestream.dev/api/v1/logos/DL/s/64x64.png', country: 'USA', alliance: 'SkyTeam' },
        { id: 3, name: 'United Airlines', code: 'UA', logo: 'https://airlinestream.dev/api/v1/logos/UA/s/64x64.png', country: 'USA', alliance: 'Star Alliance' },
        { id: 4, name: 'British Airways', code: 'BA', logo: 'https://airlinestream.dev/api/v1/logos/BA/s/64x64.png', country: 'UK', alliance: 'oneworld' },
        { id: 5, name: 'Emirates', code: 'EK', logo: 'https://airlinestream.dev/api/v1/logos/EK/s/64x64.png', country: 'UAE', alliance: 'none' },
        { id: 6, name: 'Singapore Airlines', code: 'SQ', logo: 'https://airlinestream.dev/api/v1/logos/SQ/s/64x64.png', country: 'Singapore', alliance: 'Star Alliance' },
        { id: 7, name: 'Lufthansa', code: 'LH', logo: 'https://airlinestream.dev/api/v1/logos/LH/s/64x64.png', country: 'Germany', alliance: 'Star Alliance' },
        { id: 8, name: 'Qatar Airways', code: 'QR', logo: 'https://airlinestream.dev/api/v1/logos/QR/s/64x64.png', country: 'Qatar', alliance: 'oneworld' },
        { id: 9, name: 'Air France', code: 'AF', logo: 'https://airlinestream.dev/api/v1/logos/AF/s/64x64.png', country: 'France', alliance: 'SkyTeam' },
        { id: 10, name: 'KLM', code: 'KL', logo: 'https://airlinestream.dev/api/v1/logos/KL/s/64x64.png', country: 'Netherlands', alliance: 'SkyTeam' },
        { id: 11, name: 'Turkish Airlines', code: 'TK', logo: 'https://airlinestream.dev/api/v1/logos/TK/s/64x64.png', country: 'Turkey', alliance: 'Star Alliance' },
        { id: 12, name: 'Etihad Airways', code: 'EY', logo: 'https://airlinestream.dev/api/v1/logos/EY/s/64x64.png', country: 'UAE', alliance: 'none' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getAirlineLogo = (code) => {
    if (!code) return 'https://via.placeholder.com/80?text=Airline';
    return `https://airlinestream.dev/api/v1/logos/${code}/s/64x64.png`;
  };

  const filteredAirlines = airlines.filter(airline =>
    airline.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    airline.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (airline.country && airline.country.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="airline-directory">
      <div className="directory-header">
        <h1><FaPlane /> Airline Directory</h1>
        <p>Browse all airlines and their details</p>
        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search airlines by name, code, or country..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <span className="airline-count">{filteredAirlines.length} airlines found</span>
      </div>

      <div className="airline-grid">
        {filteredAirlines.map(airline => (
          <Link to={`/airlines/${airline.id}`} key={airline.id} className="airline-card">
            <img 
              src={getAirlineLogo(airline.code)} 
              alt={airline.name}
              className="airline-logo"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/80x60?text=' + airline.code;
              }}
            />
            <div className="airline-info">
              <h3>{airline.name}</h3>
              <p className="airline-code">{airline.code}</p>
              <p className="airline-country"><FaGlobe /> {airline.country || 'Global'}</p>
              {airline.alliance && airline.alliance !== '-' && (
                <span className="airline-alliance">{airline.alliance}</span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AirlineDirectory;