import React from 'react';
import HeroSection from './HeroSection';
import PopularDestinations from './PopularDestinations';
import FeaturedAirlines from './FeaturedAirlines';
import TravelOffers from './TravelOffers';
import CustomerReviews from './CustomerReviews';
import Newsletter from './Newsletter';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />
      <PopularDestinations />
      <FeaturedAirlines />
      <TravelOffers />
      <CustomerReviews />
      <Newsletter />
    </div>
  );
};

export default Home;