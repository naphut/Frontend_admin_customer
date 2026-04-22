import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // Add timeout to prevent hanging requests
  timeout: 10000,
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log API requests in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`, config.data || config.params);
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    // Log API responses in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`API Response: ${response.status} ${response.config.url}`, response.data);
    }
    return response;
  },
  (error) => {
    // Handle timeout errors
    if (error.code === 'ECONNABORTED') {
      toast.error('Request timeout. Please try again.');
      return Promise.reject(error);
    }
    
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminUser');
      window.location.href = '/login';
      toast.error('Session expired. Please login again.');
    } else if (error.response?.status === 403) {
      toast.error('You do not have permission to perform this action');
    } else if (error.response?.status === 404) {
      toast.error('Resource not found');
    } else if (error.response?.status >= 500) {
      toast.error('Server error. Please try again later.');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => {
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);
    return axios.post(`${API_URL}/auth/login`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  getMe: () => api.get('/auth/me'),
};

// Products API
export const productsAPI = {
  getAll: (includeTest = false) => api.get(`/products?include_test=${includeTest}`),
  getById: (id, includeTest = false) => api.get(`/products/${id}?include_test=${includeTest}`),
  getTest: () => api.get('/products/test'),
  getTestById: (id) => api.get(`/products/test/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
};

// Orders API with enhanced payment verification
export const ordersAPI = {
  getAll: (skip = 0, limit = 100) => api.get(`/orders?skip=${skip}&limit=${limit}`),
  getById: (id) => api.get(`/orders/${id}`),
  getByTransaction: (transactionId) => api.get(`/orders/transaction/${transactionId}`),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, status),
  
  // Enhanced verify payment with better error handling
  verifyPayment: async (transactionId) => {
    try {
      const response = await api.post('/orders/verify-payment', { 
        transaction_id: transactionId 
      });
      
      // If payment is verified, return success
      if (response.data.verified) {
        return {
          ...response,
          data: {
            ...response.data,
            success: true,
            message: response.data.message || 'Payment verified successfully'
          }
        };
      }
      
      return response;
    } catch (error) {
      console.error('Payment verification error:', error);
      throw error;
    }
  },
  
  // Add a method to check payment status only
  checkPaymentStatus: (transactionId) => api.get(`/payment/check-status/${transactionId}`),
};

// Users API
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getRecentOrders: (limit = 10) => api.get(`/dashboard/recent-orders?limit=${limit}`),
  getTopProducts: (limit = 10) => api.get(`/dashboard/top-products?limit=${limit}`),
  getSalesOverview: (days = 30) => api.get(`/dashboard/sales-overview?days=${days}`),
};

// Payment API
export const paymentAPI = {
  createCheckout: (data) => api.post('/payment/create-checkout', data),
  verify: (data) => api.post('/payment/verify', data),
  checkStatus: (transactionId) => api.get(`/payment/check-status/${transactionId}`),
};

// Helper function to handle API errors
export const handleApiError = (error, defaultMessage = 'An error occurred') => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    const message = error.response.data?.detail || error.response.data?.message || defaultMessage;
    toast.error(message);
    return message;
  } else if (error.request) {
    // The request was made but no response was received
    toast.error('No response from server. Please check your connection.');
    return 'Network error';
  } else {
    // Something happened in setting up the request that triggered an Error
    toast.error(defaultMessage);
    return defaultMessage;
  }
};

export default api;