// frontend/api/api.js
import axios from "axios";

// This will automatically use the correct URL based on environment
export const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost/purohidhar-backend/api",
});

// Optional: Add interceptors for better error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response || error.message);
    return Promise.reject(error);
  }
);

// Optional: Add request interceptor for auth tokens
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);