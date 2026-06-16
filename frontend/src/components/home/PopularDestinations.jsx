import React from 'react';
import { Link } from 'react-router-dom';
import './PopularDestinations.css';

const destinations = [
  {
    id: 1,
    name: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400',
    price: '$299'
  },
  {
    id: 2,
    name: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
    price: '$399'
  },
  {
    id: 3,
    name: 'New York',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400',
    price: '$249'
  },
  {
    id: 4,
    name: 'Dubai',
    country: 'UAE',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400',
    price: '$349'
  }
];

const PopularDestinations = () => {
  return (
    <section className="popular-destinations">
      <div className="section-header">
        <h2>Popular Destinations</h2>
        <p>Explore the most loved destinations around the world</p>
      </div>
      <div className="destinations-grid">
        {destinations.map((dest) => (
          <Link to={`/destinations/${dest.id}`} key={dest.id} className="destination-card">
            <div className="destination-image">
              <img src={dest.image} alt={dest.name} />
              <div className="destination-overlay">
                <span className="destination-price">{dest.price}</span>
              </div>
            </div>
            <div className="destination-info">
              <h3>{dest.name}</h3>
              <p>{dest.country}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default PopularDestinations;