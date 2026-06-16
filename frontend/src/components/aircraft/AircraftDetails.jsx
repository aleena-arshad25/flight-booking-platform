import React from 'react';
import { useParams } from 'react-router-dom';

const AircraftDetails = () => {
  const { id } = useParams();

  return (
    <div style={{ padding: '40px', maxWidth: '1280px', margin: '0 auto' }}>
      <h2>Aircraft Details</h2>
      <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginTop: '20px' }}>
        <p>Aircraft ID: {id}</p>
        <p>Loading aircraft details...</p>
      </div>
    </div>
  );
};

export default AircraftDetails;