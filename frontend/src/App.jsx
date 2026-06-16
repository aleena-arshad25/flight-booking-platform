import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Layout
import Layout from './components/layout/Layout';

// Auth
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import ForgotPassword from './components/auth/ForgotPassword';
import ResetPassword from './components/auth/ResetPassword';

// Home
import Home from './components/home/Home';

// Flights
import FlightSearch from './components/home/FlightSearch';
import FlightResults from './components/flights/FlightResults';
import FlightDetails from './components/flights/FlightDetails';

// Booking
import BookingConfirmation from './components/booking/BookingConfirmation';

// Dashboard
import UserDashboard from './components/dashboard/UserDashboard';
import ProfileManagement from './components/dashboard/ProfileManagement';
import BookingHistory from './components/dashboard/BookingHistory';
import Wishlist from './components/dashboard/Wishlist';

// Admin
import AdminDashboard from './components/admin/AdminDashboard';
import AdminUsers from './components/admin/AdminUsers';
import AdminFlights from './components/admin/AdminFlights';
import AdminAirlines from './components/admin/AdminAirlines';
import AdminAircraft from './components/admin/AdminAircraft';
import AdminDestinations from './components/admin/AdminDestinations';
import AdminBlogs from './components/admin/AdminBlogs';
import AdminReviews from './components/admin/AdminReviews';
import AdminCoupons from './components/admin/AdminCoupons';
import AdminSupport from './components/admin/AdminSupport';

// Airlines
import AirlineDirectory from './components/airlines/AirlineDirectory';
import AirlineDetails from './components/airlines/AirlineDetails';

// Aircraft
import AircraftDirectory from './components/aircraft/AircraftDirectory';
import AircraftDetails from './components/aircraft/AircraftDetails';

// Destinations
import DestinationExplorer from './components/destinations/DestinationExplorer';
import DestinationDetails from './components/destinations/DestinationDetails';

// Blog
import BlogList from './components/blog/BlogList';
import BlogDetails from './components/blog/BlogDetails';

// Contact
import ContactUs from './components/contact/ContactUs';

// Common
import PrivateRoute from './components/common/PrivateRoute';
import AdminRoute from './components/common/AdminRoute';

// Styles
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/flights/search" element={<FlightSearch />} />
          <Route path="/flights/results" element={<FlightResults />} />
          <Route path="/flights/:id" element={<FlightDetails />} />
          <Route path="/airlines" element={<AirlineDirectory />} />
          <Route path="/airlines/:id" element={<AirlineDetails />} />
          <Route path="/aircraft" element={<AircraftDirectory />} />
          <Route path="/aircraft/:id" element={<AircraftDetails />} />
          <Route path="/destinations" element={<DestinationExplorer />} />
          <Route path="/destinations/:id" element={<DestinationDetails />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:id" element={<BlogDetails />} />
          <Route path="/contact" element={<ContactUs />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><ProfileManagement /></PrivateRoute>} />
          <Route path="/bookings" element={<PrivateRoute><BookingHistory /></PrivateRoute>} />
          <Route path="/wishlist" element={<PrivateRoute><Wishlist /></PrivateRoute>} />
          <Route path="/booking/confirmation/:id" element={<PrivateRoute><BookingConfirmation /></PrivateRoute>} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
          <Route path="/admin/flights" element={<AdminRoute><AdminFlights /></AdminRoute>} />
          <Route path="/admin/airlines" element={<AdminRoute><AdminAirlines /></AdminRoute>} />
          <Route path="/admin/aircraft" element={<AdminRoute><AdminAircraft /></AdminRoute>} />
          <Route path="/admin/destinations" element={<AdminRoute><AdminDestinations /></AdminRoute>} />
          <Route path="/admin/blogs" element={<AdminRoute><AdminBlogs /></AdminRoute>} />
          <Route path="/admin/reviews" element={<AdminRoute><AdminReviews /></AdminRoute>} />
          <Route path="/admin/coupons" element={<AdminRoute><AdminCoupons /></AdminRoute>} />
          <Route path="/admin/support" element={<AdminRoute><AdminSupport /></AdminRoute>} />
          
          {/* 404 */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
      <ToastContainer position="bottom-right" autoClose={3000} />
    </AuthProvider>
  );
}

export default App;