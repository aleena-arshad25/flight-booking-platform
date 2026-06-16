import React from 'react';
import { Link } from 'react-router-dom';

const destinations = [
  { id: 1, name: 'Paris', country: 'France', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400' },
  { id: 2, name: 'Tokyo', country: 'Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400' },
  { id: 3, name: 'New York', country: 'USA', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400' },
];

const DestinationExplorer = () => {
  return (
    <div style={{ padding: '40px', maxWidth: '1280px', margin: '0 auto' }}>
      <h2>Destination Explorer</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '20px' }}>
        {destinations.map(dest => (
          <Link to={`/destinations/${dest.id}`} key={dest.id} style={{ 
            background: 'white', 
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            textDecoration: 'none',
            color: 'inherit'
          }}>
            <img src={dest.image} alt={dest.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '16px' }}>
              <h3>{dest.name}</h3>
              <p style={{ color: '#718096' }}>{dest.country}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default DestinationExplorer;