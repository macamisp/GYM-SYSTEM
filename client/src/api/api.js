import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const auth = {
  register: (email, password, role) =>
    api.post('/auth/register', { email, password, role }),
  login: (email, password) => api.post('/auth/login', { email, password }),
  getMe: () => api.get('/auth/me'),
};

// Members endpoints
export const members = {
  getAll: () => api.get('/members'),
  getById: (id) => api.get(`/members/${id}`),
  create: (data) => api.post('/members', data),
  update: (id, data) => api.put(`/members/${id}`, data),
  delete: (id) => api.delete(`/members/${id}`),
  assignTrainer: (memberId, trainerId) =>
    api.post('/members/assign-trainer', { memberId, trainerId }),
};

// Trainers endpoints
export const trainers = {
  getAll: () => api.get('/trainers'),
  getById: (id) => api.get(`/trainers/${id}`),
  create: (data) => api.post('/trainers', data),
  update: (id, data) => api.put(`/trainers/${id}`, data),
  delete: (id) => api.delete(`/trainers/${id}`),
};

// Schedules endpoints
export const schedules = {
  getAll: () => api.get('/schedules'),
  getByMember: (memberId) => api.get(`/schedules/member/${memberId}`),
  getByTrainer: (trainerId) => api.get(`/schedules/trainer/${trainerId}`),
  create: (data) => api.post('/schedules', data),
  update: (id, data) => api.put(`/schedules/${id}`, data),
  cancel: (id) => api.put(`/schedules/${id}/cancel`, {}),
};

// Payments endpoints
export const payments = {
  getAll: () => api.get('/payments'),
  getByMember: (memberId) => api.get(`/payments/member/${memberId}`),
  create: (data) => api.post('/payments', data),
  updateStatus: (id, status) =>
    api.put(`/payments/${id}/status`, { status }),
  refund: (id) => api.post(`/payments/${id}/refund`, {}),
};

export default api;
