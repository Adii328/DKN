import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Add request interceptor to include auth headers
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.id) {
      config.headers['X-User-Id'] = user.id;
      config.headers['X-User-Role'] = user.role;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for user-friendly error messages
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response) {
      error.userMessage = 'Cannot reach server. Make sure the backend is running at http://localhost:8080.';
    } else if (error.response?.data?.error) {
      error.userMessage = error.response.data.error;
    } else if (error.response?.status === 403) {
      error.userMessage = 'You do not have permission for this action.';
    } else if (error.response?.status >= 500) {
      error.userMessage = 'Server error. Please try again later.';
    } else {
      error.userMessage = error.message || 'Something went wrong.';
    }
    return Promise.reject(error);
  }
);

export default api;
