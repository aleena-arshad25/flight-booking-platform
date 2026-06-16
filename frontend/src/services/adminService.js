import api from './api';

export const adminService = {
  getStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data.data;
  },

  getUserAnalytics: async () => {
    const response = await api.get('/admin/users-analytics');
    return response.data.data;
  },

  getBookingAnalytics: async (period = 'monthly') => {
    const response = await api.get(`/admin/booking-analytics?period=${period}`);
    return response.data.data;
  },

  // User management
  getUsers: async (params = {}) => {
    const response = await api.get('/admin/users', { params });
    return response.data.data;
  },

  updateUser: async (userId, data) => {
    const response = await api.put(`/admin/users/${userId}`, data);
    return response.data.data;
  },

  deleteUser: async (userId) => {
    const response = await api.delete(`/admin/users/${userId}`);
    return response.data.data;
  },

  // Flight management
  getFlights: async (params = {}) => {
    const response = await api.get('/admin/flights', { params });
    return response.data.data;
  },

  createFlight: async (data) => {
    const response = await api.post('/admin/flights', data);
    return response.data.data;
  },

  updateFlight: async (flightId, data) => {
    const response = await api.put(`/admin/flights/${flightId}`, data);
    return response.data.data;
  },

  deleteFlight: async (flightId) => {
    const response = await api.delete(`/admin/flights/${flightId}`);
    return response.data.data;
  },

  // Airline management
  getAirlines: async (params = {}) => {
    const response = await api.get('/admin/airlines', { params });
    return response.data.data;
  },

  createAirline: async (data) => {
    const response = await api.post('/admin/airlines', data);
    return response.data.data;
  },

  updateAirline: async (airlineId, data) => {
    const response = await api.put(`/admin/airlines/${airlineId}`, data);
    return response.data.data;
  },

  deleteAirline: async (airlineId) => {
    const response = await api.delete(`/admin/airlines/${airlineId}`);
    return response.data.data;
  },

  // Destination management
  getDestinations: async (params = {}) => {
    const response = await api.get('/admin/destinations', { params });
    return response.data.data;
  },

  createDestination: async (data) => {
    const response = await api.post('/admin/destinations', data);
    return response.data.data;
  },

  updateDestination: async (destinationId, data) => {
    const response = await api.put(`/admin/destinations/${destinationId}`, data);
    return response.data.data;
  },

  deleteDestination: async (destinationId) => {
    const response = await api.delete(`/admin/destinations/${destinationId}`);
    return response.data.data;
  },

  // Blog management
  getBlogs: async (params = {}) => {
    const response = await api.get('/admin/blogs', { params });
    return response.data.data;
  },

  createBlog: async (data) => {
    const response = await api.post('/admin/blogs', data);
    return response.data.data;
  },

  updateBlog: async (blogId, data) => {
    const response = await api.put(`/admin/blogs/${blogId}`, data);
    return response.data.data;
  },

  deleteBlog: async (blogId) => {
    const response = await api.delete(`/admin/blogs/${blogId}`);
    return response.data.data;
  },

  // Review management
  getReviews: async (params = {}) => {
    const response = await api.get('/admin/reviews', { params });
    return response.data.data;
  },

  updateReview: async (reviewId, data) => {
    const response = await api.put(`/admin/reviews/${reviewId}`, data);
    return response.data.data;
  },

  deleteReview: async (reviewId) => {
    const response = await api.delete(`/admin/reviews/${reviewId}`);
    return response.data.data;
  },

  // Coupon management
  getCoupons: async (params = {}) => {
    const response = await api.get('/admin/coupons', { params });
    return response.data.data;
  },

  createCoupon: async (data) => {
    const response = await api.post('/admin/coupons', data);
    return response.data.data;
  },

  updateCoupon: async (couponId, data) => {
    const response = await api.put(`/admin/coupons/${couponId}`, data);
    return response.data.data;
  },

  deleteCoupon: async (couponId) => {
    const response = await api.delete(`/admin/coupons/${couponId}`);
    return response.data.data;
  },

  // Support tickets
  getSupportTickets: async (params = {}) => {
    const response = await api.get('/admin/support', { params });
    return response.data.data;
  },

  updateSupportTicket: async (ticketId, data) => {
    const response = await api.put(`/admin/support/${ticketId}`, data);
    return response.data.data;
  },

  deleteSupportTicket: async (ticketId) => {
    const response = await api.delete(`/admin/support/${ticketId}`);
    return response.data.data;
  },
};
