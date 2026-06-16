import React from 'react';
import { useParams, Link } from 'react-router-dom';

const BookingConfirmation = () => {
  const { id } = useParams();

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      <div style={{ background: '#def7ec', padding: '30px', borderRadius: '12px' }}>
        <h2 style={{ color: '#03543f' }}>✅ Booking Confirmed!</h2>
        <p style={{ fontSize: '18px', margin: '20px 0' }}>Your booking has been confirmed successfully.</p>
        <p><strong>Booking ID:</strong> {id}</p>
        <p>A confirmation email has been sent to your email address.</p>
        <Link to="/dashboard" style={{ 
          display: 'inline-block', 
          marginTop: '20px',
          padding: '12px 30px',
          background: '#2563eb',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '5px'
        }}>
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default BookingConfirmation;