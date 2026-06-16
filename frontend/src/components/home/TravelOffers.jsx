import React from 'react';
import { Link } from 'react-router-dom';
import './TravelOffers.css';

const offers = [
  {
    id: 1,
    title: 'Summer Sale',
    description: 'Get up to 40% off on flights to Europe',
    discount: '40% OFF',
    color: 'linear-gradient(135deg, #2563eb, #1d4ed8)'
  },
  {
    id: 2,
    title: 'Last Minute Deals',
    description: 'Amazing prices on flights departing this week',
    discount: 'Up to 50%',
    color: 'linear-gradient(135deg, #10b981, #059669)'
  },
  {
    id: 3,
    title: 'Business Class Special',
    description: 'Luxury travel at economy prices',
    discount: '30% OFF',
    color: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
  }
];

const TravelOffers = () => {
  return (
    <section className="travel-offers">
      <div className="section-header">
        <h2>Exclusive Offers</h2>
        <p>Get the best deals on your next flight</p>
      </div>
      <div className="offers-grid">
        {offers.map((offer) => (
          <div key={offer.id} className="offer-card" style={{ background: offer.color }}>
            <div className="offer-content">
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              <span className="offer-discount">{offer.discount}</span>
              <Link to="/flights/search" className="offer-btn">
                Book Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TravelOffers;