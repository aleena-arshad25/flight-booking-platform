import React from 'react';
import { Link } from 'react-router-dom';

const aircraft = [
  { id: 1, name: 'Boeing 737-800', manufacturer: 'Boeing', category: 'Commercial' },
  { id: 2, name: 'Airbus A320neo', manufacturer: 'Airbus', category: 'Commercial' },
  { id: 3, name: 'Boeing 787 Dreamliner', manufacturer: 'Boeing', category: 'Commercial' },
];

const AircraftDirectory = () => {
  return (
    <div style={{ padding: '40px', maxWidth: '1280px', margin: '0 auto' }}>
      <h2>Aircraft Directory</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
        {aircraft.map(plane => (
          <Link to={`/aircraft/${plane.id}`} key={plane.id} style={{ 
            background: 'white', 
            padding: '20px', 
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textDecoration: 'none',
            color: 'inherit'
          }}>
            <h3>{plane.name}</h3>
            <p style={{ color: '#718096' }}>Manufacturer: {plane.manufacturer}</p>
            <p style={{ color: '#718096' }}>Category: {plane.category}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AircraftDirectory;