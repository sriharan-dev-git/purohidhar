// api/api.js
import axios from 'axios';

// Use relative path if frontend and backend are on same domain
// Or absolute path if they're separate
const API_BASE_URL = 'http://localhost/purohidhar-backend/api';

const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// Request interceptor to add token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log request for debugging
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);
// Add response interceptor for debugging
API.interceptors.response.use(
  (response) => {
    console.log('API Response Full:', {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      data: response.data,
      config: {
        url: response.config.url,
        method: response.config.method,
        data: response.config.data
      }
    });
    return response;
  },
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
// Response interceptor for errors
API.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.message);
    
    if (error.code === 'ERR_NETWORK') {
      console.error('Network Error Details:');
      console.error('- Backend URL:', API_BASE_URL);
      console.error('- Make sure backend server (Apache/XAMPP) is running');
      console.error('- Check if PHP is running on port 80');
    }
    
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      sessionStorage.removeItem('token');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

export { API, API_BASE_URL };