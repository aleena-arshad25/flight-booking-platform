import React, { useState } from 'react';

const FlightFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    stops: '',
    airlines: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h3>Filters</h3>
      <div style={{ marginTop: '15px' }}>
        <label>Price Range</label>
        <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
          <input
            type="number"
            name="minPrice"
            placeholder="Min"
            value={filters.minPrice}
            onChange={handleChange}
            style={{ flex: 1, padding: '8px', border: '1px solid #ddd', borderRadius: '5px' }}
          />
          <input
            type="number"
            name="maxPrice"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={handleChange}
            style={{ flex: 1, padding: '8px', border: '1px solid #ddd', borderRadius: '5px' }}
          />
        </div>
      </div>
      <div style={{ marginTop: '15px' }}>
        <label>Stops</label>
        <select
          name="stops"
          value={filters.stops}
          onChange={handleChange}
          style={{ width: '100%', padding: '8px', marginTop: '5px', border: '1px solid #ddd', borderRadius: '5px' }}
        >
          <option value="">All</option>
          <option value="0">Direct</option>
          <option value="1">1 Stop</option>
          <option value="2">2+ Stops</option>
        </select>
      </div>
    </div>
  );
};

export default FlightFilters;