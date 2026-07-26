import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('scholarsync_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

export const profileAPI = {
  getProfile: () => api.get('/profile'),
  updateProfile: (data) => api.put('/profile', data),
};

export const scholarshipAPI = {
  getAll: (params) => api.get('/scholarships', { params }),
  getById: (id) => api.get(`/scholarships/${id}`),
  toggleSave: (id) => api.post(`/scholarships/${id}/save`),
  apply: (id, notes) => api.post(`/scholarships/${id}/apply`, { notes }),
  getUserSaved: () => api.get('/scholarships/user/saved'),
  getUserApplications: () => api.get('/scholarships/user/applications'),
};

export const recommendationAPI = {
  getRecommendations: (limit = 50) => api.post('/recommendations', {}, { params: { limit } }),
};

export const feedbackAPI = {
  recordFeedback: (data) => api.post('/feedback', data),
};

export const chatbotAPI = {
  query: (message) => api.post('/chat', { message }),
};

export const analyticsAPI = {
  getAnalytics: () => api.get('/analytics'),
};

export const adminAPI = {
  getAnalytics: () => api.get('/admin/analytics'),
  createScholarship: (data) => api.post('/admin/scholarship', data),
  updateScholarship: (id, data) => api.put(`/admin/update/${id}`, data),
  deleteScholarship: (id) => api.delete(`/admin/scholarship/${id}`),
};

export default api;
