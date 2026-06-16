import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaPlane, FaUsers, FaCalendar, FaSearch, FaExchangeAlt } from 'react-icons/fa';
import './FlightSearch.css';

const FlightSearch = () => {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState('round');
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    departureDate: new Date(),
    returnDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    travelers: 1,
    cabinClass: 'economy',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (date, field) => {
    setSearchData(prev => ({ ...prev, [field]: date }));
  };

  const handleSwap = () => {
    setSearchData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams(searchData).toString();
    navigate(`/flights/results?${queryParams}`);
  };

  return (
    <div className="flight-search-wrapper">
      <div className="flight-search-card">
        <div className="trip-selector">
          <button
            className={`trip-btn ${tripType === 'round' ? 'active' : ''}`}
            onClick={() => setTripType('round')}
          >
            <FaExchangeAlt /> Round Trip
          </button>
          <button
            className={`trip-btn ${tripType === 'oneway' ? 'active' : ''}`}
            onClick={() => setTripType('oneway')}
          >
            <FaPlane /> One Way
          </button>
          <button
            className={`trip-btn ${tripType === 'multi' ? 'active' : ''}`}
            onClick={() => setTripType('multi')}
          >
            <FaCalendar /> Multi-City
          </button>
        </div>

        <form onSubmit={handleSearch} className="search-form-modern">
          <div className="search-row">
            <div className="search-group">
              <label>From</label>
              <div className="search-input-wrapper">
                <FaPlane className="input-icon" />
                <input
                  type="text"
                  name="from"
                  placeholder="City or Airport"
                  value={searchData.from}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <button type="button" className="swap-btn" onClick={handleSwap}>
              <FaExchangeAlt />
            </button>

            <div className="search-group">
              <label>To</label>
              <div className="search-input-wrapper">
                <FaPlane className="input-icon" />
                <input
                  type="text"
                  name="to"
                  placeholder="City or Airport"
                  value={searchData.to}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="search-row">
            <div className="search-group">
              <label>Departure</label>
              <div className="search-input-wrapper">
                <FaCalendar className="input-icon" />
                <DatePicker
                  selected={searchData.departureDate}
                  onChange={(date) => handleDateChange(date, 'departureDate')}
                  minDate={new Date()}
                  dateFormat="MMM d, yyyy"
                  className="date-picker-modern"
                  placeholderText="Select date"
                />
              </div>
            </div>

            {tripType === 'round' && (
              <div className="search-group">
                <label>Return</label>
                <div className="search-input-wrapper">
                  <FaCalendar className="input-icon" />
                  <DatePicker
                    selected={searchData.returnDate}
                    onChange={(date) => handleDateChange(date, 'returnDate')}
                    minDate={searchData.departureDate}
                    dateFormat="MMM d, yyyy"
                    className="date-picker-modern"
                    placeholderText="Select date"
                  />
                </div>
              </div>
            )}

            <div className="search-group">
              <label>Travelers</label>
              <div className="search-input-wrapper">
                <FaUsers className="input-icon" />
                <select
                  name="travelers"
                  value={searchData.travelers}
                  onChange={handleInputChange}
                  className="select-modern"
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Traveler' : 'Travelers'}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="search-group">
              <label>Cabin</label>
              <div className="search-input-wrapper">
                <FaPlane className="input-icon" />
                <select
                  name="cabinClass"
                  value={searchData.cabinClass}
                  onChange={handleInputChange}
                  className="select-modern"
                >
                  <option value="economy">Economy</option>
                  <option value="premium">Premium Economy</option>
                  <option value="business">Business</option>
                  <option value="first">First Class</option>
                </select>
              </div>
            </div>
          </div>

          <button type="submit" className="search-submit-btn">
            <FaSearch /> Search Flights
          </button>
        </form>
      </div>
    </div>
  );
};

export default FlightSearch;