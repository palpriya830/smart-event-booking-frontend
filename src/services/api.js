
import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:5000/api",
  // baseURL: "http://localhost:4000/api",  
  baseURL: import.meta.env.DEV
  ? "http://localhost:4000/api"
  : "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to protected API requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
