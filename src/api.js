import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password, role) => api.post('/auth/register', { name, email, password, role }),
};

export const complaintsAPI = {
  getComplaints: () => api.get('/complaints'),
  createComplaint: (complaintData) => api.post('/complaints', complaintData),
  updateComplaint: (id, updateData) => api.put(`/complaints/${id}`, updateData),
  deleteComplaint: (id) => api.delete(`/complaints/${id}`),
};

export const featureAPI = {
  getAcademicCalendar: () => api.get('/features/academic-calendar'),
  getTimeTable: () => api.get('/features/timetable'),
  getAttendance: () => api.get('/features/attendance'),
  getLMS: () => api.get('/features/lms'),
  getAnnouncements: () => api.get('/features/announcements'),
  getTransport: () => api.get('/features/transport'),
  getAssessments: () => api.get('/features/assessments'),
  getFees: () => api.get('/features/fees'),
  getFeedback: () => api.get('/features/feedback'),
  getCirculars: () => api.get('/features/circulars'),
  getMentors: () => api.get('/features/mentors'),
  getLeaveRequests: () => api.get('/features/leave-requests'),
};

export default api;