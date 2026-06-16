import React, { useState } from 'react';

const CouponInput = () => {
  const [coupon, setCoupon] = useState('');

  const handleApply = () => {
    alert(`Coupon ${coupon} applied!`);
  };

  return (
    <div style={{ display: 'flex', gap: '10px', padding: '20px' }}>
      <input
        type="text"
        placeholder="Enter coupon code"
        value={coupon}
        onChange={(e) => setCoupon(e.target.value)}
        style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
      />
      <button onClick={handleApply} style={{ 
        padding: '10px 20px', 
        background: '#2563eb', 
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
      }}>
        Apply
      </button>
    </div>
  );
};

export default CouponInput;