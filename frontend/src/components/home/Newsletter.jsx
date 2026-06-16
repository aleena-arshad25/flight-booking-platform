import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import './Newsletter.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email');
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await axios.post(`${API_URL}/subscribe`, { email });
      if (response.data.success) {
        toast.success('Subscribed successfully! 🎉');
        setEmail('');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Subscription failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-content">
        <h2>Subscribe to Our Newsletter</h2>
        <p>Get the latest flight discounts, travel tips, and more straight to your inbox.</p>
        <form onSubmit={handleSubmit} className="newsletter-form">
          <div className="newsletter-input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" disabled={isSubmitting}>
            <FaPaperPlane /> {isSubmitting ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;