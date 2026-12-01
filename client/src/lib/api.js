import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('meridian_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use((response) => response, (error) => {
  if (error.response?.status === 401 && localStorage.getItem('meridian_token')) {
    localStorage.removeItem('meridian_token');
    if (!['/login', '/register'].includes(window.location.pathname)) window.location.href = '/login';
  }
  return Promise.reject(error);
});
export function getErrorMessage(error) { return error.response?.data?.message || 'Could not reach the server. Check your connection and try again.'; }
export default api;
