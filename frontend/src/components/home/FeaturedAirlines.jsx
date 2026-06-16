import React from 'react';
import { Link } from 'react-router-dom';
import './FeaturedAirlines.css';

const airlines = [
  { 
    id: 1, 
    name: 'Emirates', 
    logo: 'https://airlinestream.dev/api/v1/logos/EK/r/120x80.png',
    code: 'EK'
  },
  { 
    id: 2, 
    name: 'Singapore Airlines', 
    logo: 'https://airlinestream.dev/api/v1/logos/SQ/r/120x80.png',
    code: 'SQ'
  },
  { 
    id: 3, 
    name: 'Delta Airlines', 
    logo: 'https://airlinestream.dev/api/v1/logos/DL/r/120x80.png',
    code: 'DL'
  },
  { 
    id: 4, 
    name: 'British Airways', 
    logo: 'https://airlinestream.dev/api/v1/logos/BA/r/120x80.png',
    code: 'BA'
  },
  { 
    id: 5, 
    name: 'Lufthansa', 
    logo: 'https://airlinestream.dev/api/v1/logos/LH/r/120x80.png',
    code: 'LH'
  },
  { 
    id: 6, 
    name: 'Qatar Airways', 
    logo: 'https://airlinestream.dev/api/v1/logos/QR/r/120x80.png',
    code: 'QR'
  },
];

const FeaturedAirlines = () => {
  return (
    <section className="featured-airlines">
      <div className="section-header">
        <h2>Featured Airlines</h2>
        <p>Travel with the world's best airlines</p>
      </div>
      <div className="airlines-grid">
        {airlines.map((airline) => (
          <Link to={`/airlines/${airline.id}`} key={airline.id} className="airline-card">
            <img 
              src={airline.logo} 
              alt={airline.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `https://ui-avatars.com/api/?name=${airline.name}&background=667eea&color=fff&size=60`;
              }}
            />
            <span className="airline-name">{airline.name}</span>
            <span className="airline-code">{airline.code}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FeaturedAirlines;