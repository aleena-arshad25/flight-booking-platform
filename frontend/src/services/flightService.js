import api from './api';

export const flightService = {
  searchFlights: async (params) => {
    const response = await api.get('/flights', { params });
    return response.data;
  },

  getFlight: async (id) => {
    const response = await api.get(`/flights/${id}`);
    return response.data;
  },

  createFlight: async (data) => {
    const response = await api.post('/flights', data);
    return response.data;
  },

  updateFlight: async (id, data) => {
    const response = await api.put(`/flights/${id}`, data);
    return response.data;
  },

  deleteFlight: async (id) => {
    const response = await api.delete(`/flights/${id}`);
    return response.data;
  },
};