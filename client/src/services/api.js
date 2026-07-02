import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  // withCredentials required for attaching HTTP-only auth cookies across CORS
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// attach Bearer token from localStorage as fallback when cross-domain third-party cookies are blocked by browser
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      console.warn('Unauthorized or expired session');
    }
    return Promise.reject(err);
  }
);

export default api;
