import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaTrash, FaEye, FaPlane, FaMapMarkerAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import './Wishlist.css';

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([
    { 
      id: 1, 
      name: 'Paris', 
      country: 'France', 
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400',
      price: 299,
      rating: 4.8,
      flights: 45
    },
    { 
      id: 2, 
      name: 'Tokyo', 
      country: 'Japan', 
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400',
      price: 399,
      rating: 4.9,
      flights: 32
    },
    { 
      id: 3, 
      name: 'Bali', 
      country: 'Indonesia', 
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400',
      price: 279,
      rating: 4.7,
      flights: 28
    },
  ]);

  const handleRemove = (id) => {
    if (window.confirm('Remove from wishlist?')) {
      setWishlistItems(wishlistItems.filter(item => item.id !== id));
      toast.success('Removed from wishlist!');
    }
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty">
        <div className="empty-state">
          <FaHeart className="empty-icon" />
          <h2>Your Wishlist is Empty</h2>
          <p>Start saving your favorite destinations!</p>
          <Link to="/flights/search" className="btn btn-primary">Search Flights</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-container">
      <div className="wishlist-header">
        <h1>❤️ My Wishlist</h1>
        <p>{wishlistItems.length} destinations saved</p>
      </div>

      <div className="wishlist-grid">
        {wishlistItems.map((item) => (
          <div key={item.id} className="wishlist-card">
            <div className="wishlist-image">
              <img src={item.image} alt={item.name} />
              <button className="wishlist-remove" onClick={() => handleRemove(item.id)}>
                <FaTrash />
              </button>
              <div className="wishlist-badge">❤️ Saved</div>
            </div>
            <div className="wishlist-content">
              <h3>{item.name}</h3>
              <p className="destination-country"><FaMapMarkerAlt /> {item.country}</p>
              <div className="wishlist-meta">
                <span>⭐ {item.rating}</span>
                <span>{item.flights} flights</span>
              </div>
              <div className="wishlist-price">
                From <span className="price">${item.price}</span>
              </div>
              <div className="wishlist-actions">
                <Link to={`/destinations/${item.id}`} className="btn btn-primary">
                  <FaEye /> View Details
                </Link>
                <Link to={`/flights/search?to=${item.name}`} className="btn btn-secondary">
                  <FaPlane /> Book Flight
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;