import React from 'react';
import FlightSearch from './FlightSearch';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg">
        <div className="hero-pattern"></div>
        <div className="hero-pattern-2"></div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                <span className="gradient-text">Explore</span> the World
                <br />with Confidence
              </h1>
              <p className="hero-description">
                Find the best flight deals, discover amazing destinations, 
                and create unforgettable memories.
              </p>
              <div className="hero-features">
                <div className="hero-feature">
                  <span className="feature-dot"></span>
                  Best Price Guarantee
                </div>
                <div className="hero-feature">
                  <span className="feature-dot"></span>
                  24/7 Support
                </div>
                <div className="hero-feature">
                  <span className="feature-dot"></span>
                  Free Cancellation
                </div>
              </div>
            </div>
            <FlightSearch />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;