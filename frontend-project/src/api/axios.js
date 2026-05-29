import axios from 'axios';
import toast from 'react-hot-toast';

const API = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        if (window.location.pathname !== '/login') {
          toast.error('Session expired. Please login again.');
          window.location.href = '/login';
        }
      } else {
        const msg = error.response.data?.message || 'An error occurred';
        if (error.response.status !== 401) {
          toast.error(msg);
        }
      }
    } else if (error.request) {
      toast.error('Network error. Please check your connection.');
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  register: (data) => API.post('/auth/register', data),
  logout: () => API.post('/auth/logout'),
  getMe: () => API.get('/auth/me'),
};

export const vehicleAPI = {
  getAll: () => API.get('/vehicles'),
  getOne: (id) => API.get(`/vehicles/${id}`),
  create: (data) => API.post('/vehicles', data),
  update: (id, data) => API.put(`/vehicles/${id}`, data),
  delete: (id) => API.delete(`/vehicles/${id}`),
};

export const tripAPI = {
  getAll: () => API.get('/trips'),
  getOne: (id) => API.get(`/trips/${id}`),
  create: (data) => API.post('/trips', data),
  update: (id, data) => API.put(`/trips/${id}`, data),
  delete: (id) => API.delete(`/trips/${id}`),
  getDailyReport: (date) => API.get(`/trips/daily-report?date=${date}`),
};

export const maintenanceAPI = {
  getAll: () => API.get('/maintenance'),
  getOne: (id) => API.get(`/maintenance/${id}`),
  create: (data) => API.post('/maintenance', data),
  update: (id, data) => API.put(`/maintenance/${id}`, data),
  delete: (id) => API.delete(`/maintenance/${id}`),
  getReport: () => API.get('/maintenance/report'),
  getDashboardStats: () => API.get('/maintenance/dashboard/stats'),
};

export default API;
