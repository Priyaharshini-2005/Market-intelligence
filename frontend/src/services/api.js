import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  // Health check
  healthCheck: async () => {
    const response = await apiClient.get('/health');
    return response.data;
  },

  // Get prices
  getPrices: async (category = 'all', days = 7) => {
    const response = await apiClient.get('/prices', {
      params: { category, days },
    });
    return response.data;
  },

  // Get predictions
  getPredictions: async (category = 'food', item = null, days = 7) => {
    const response = await apiClient.post('/predict', {
      category,
      item,
      days,
    });
    return response.data;
  },

  // Get risk score
  getRiskScore: async (category = 'food', item = null) => {
    const response = await apiClient.get('/risk-score', {
      params: { category, item },
    });
    return response.data;
  },

  // Get categories
  getCategories: async () => {
    const response = await apiClient.get('/categories');
    return response.data;
  },

  // Get alerts
  getAlerts: async (threshold = 15) => {
    const response = await apiClient.get('/alerts', {
      params: { threshold },
    });
    return response.data;
  },
};

