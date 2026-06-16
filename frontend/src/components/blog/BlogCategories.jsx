import React from 'react';

const categories = ['Travel Tips', 'Destinations', 'Flights', 'Hotels', 'Culture'];

const BlogCategories = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h3>Categories</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {categories.map(cat => (
          <li key={cat} style={{ padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
            <a href="#" style={{ color: '#4a5568', textDecoration: 'none' }}>{cat}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogCategories;