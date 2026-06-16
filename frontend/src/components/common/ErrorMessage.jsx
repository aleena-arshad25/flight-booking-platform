import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div style={{ 
      background: '#fde8e8', 
      color: '#9b1c1c', 
      padding: '20px',
      borderRadius: '8px',
      textAlign: 'center',
      margin: '20px 0'
    }}>
      <p style={{ fontSize: '18px', marginBottom: '10px' }}>❌ {message || 'Something went wrong'}</p>
      {onRetry && (
        <button onClick={onRetry} style={{ 
          padding: '8px 20px', 
          background: '#2563eb', 
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;