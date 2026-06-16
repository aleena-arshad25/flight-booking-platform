import api from './api';

const contactService = {
  sendMessage: async (data) => {
    const response = await api.post('/contact', data);
    return response.data;
  },
};

export default contactService;