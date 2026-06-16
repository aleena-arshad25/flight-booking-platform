import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { toast } from 'react-toastify';
import axios from 'axios';
import './ContactUs.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const schema = yup.object().shape({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  email: yup.string().required('Email is required').email('Invalid email address'),
  subject: yup.string().required('Subject is required').min(5, 'Subject must be at least 5 characters'),
  message: yup.string().required('Message is required').min(10, 'Message must be at least 10 characters'),
});

const ContactUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      const response = await axios.post(`${API_URL}/contact`, data);
      
      if (response.data.success) {
        toast.success('Message sent successfully! We will get back to you soon.');
        reset();
      } else {
        toast.error(response.data.message || 'Failed to send message');
      }
    } catch (error) {
      console.error('Contact error:', error);
      toast.error(error.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: <FaPhone />, title: 'Phone', detail: '+1 (800) 123-4567' },
    { icon: <FaEnvelope />, title: 'Email', detail: 'support@skyvoyager.com' },
    { icon: <FaMapMarkerAlt />, title: 'Address', detail: '123 Travel Street, New York, NY 10001' },
  ];

  const socialLinks = [
    { icon: <FaFacebook />, url: '#', color: '#1877f2' },
    { icon: <FaTwitter />, url: '#', color: '#1da1f2' },
    { icon: <FaInstagram />, url: '#', color: '#e4405f' },
    { icon: <FaLinkedin />, url: '#', color: '#0a66c2' },
    { icon: <FaYoutube />, url: '#', color: '#ff0000' },
  ];

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1>Get in Touch</h1>
        <p>Have questions about flights, bookings, or need assistance? We're here to help you 24/7.</p>
      </div>

      <div className="contact-content">
        <div className="contact-form-wrapper">
          <h2>Send us a Message</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name" 
                {...register('name')} 
                className={errors.name ? 'error' : ''} 
                placeholder="Enter your full name" 
              />
              {errors.name && <span className="error-message">{errors.name.message}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                {...register('email')} 
                className={errors.email ? 'error' : ''} 
                placeholder="Enter your email address" 
              />
              {errors.email && <span className="error-message">{errors.email.message}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                {...register('subject')} 
                className={errors.subject ? 'error' : ''} 
                placeholder="What is this about?" 
              />
              {errors.subject && <span className="error-message">{errors.subject.message}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea 
                id="message" 
                {...register('message')} 
                className={errors.message ? 'error' : ''} 
                rows="5" 
                placeholder="Write your message here..." 
              />
              {errors.message && <span className="error-message">{errors.message.message}</span>}
            </div>

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        <div className="contact-info-wrapper">
          <div className="contact-info-card">
            <h3>Contact Information</h3>
            <div className="info-items">
              {contactInfo.map((item, index) => (
                <div key={index} className="info-item">
                  <div className="info-icon">{item.icon}</div>
                  <div className="info-detail">
                    <strong>{item.title}</strong>
                    <span>{item.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-info-card">
            <h3>Connect With Us</h3>
            <p className="connect-text">Follow us on social media for the latest travel deals and inspiration.</p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.url} className="social-link" style={{ '--hover-color': social.color }} target="_blank" rel="noopener noreferrer">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="contact-info-card">
            <h3>Business Hours</h3>
            <div className="business-hours">
              <p><strong>Monday - Friday:</strong> 9:00 AM - 9:00 PM EST</p>
              <p><strong>Saturday:</strong> 10:00 AM - 6:00 PM EST</p>
              <p><strong>Sunday:</strong> 10:00 AM - 4:00 PM EST</p>
              <p className="emergency"><strong>Emergency Support:</strong> 24/7 Available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;