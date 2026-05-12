import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

const notificationAPI = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests if available
notificationAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const notificationService = {
  // Get user notifications
  getNotifications: () =>
    notificationAPI.get('/notifications'),

  // Get staff notifications for new complaints
  getStaffNotifications: () =>
    notificationAPI.get('/notifications/staff'),

  // Create notification (server-side)
  createNotification: (notificationData) =>
    notificationAPI.post('/notifications', notificationData),

  // Mark notification as read
  markAsRead: (notificationId) =>
    notificationAPI.put(`/notifications/${notificationId}/read`),

  // Delete notification
  deleteNotification: (notificationId) =>
    notificationAPI.delete(`/notifications/${notificationId}`),

  // Send reminder notification (triggered by cron job)
  sendReminderNotifications: () =>
    notificationAPI.post('/notifications/send-reminders'),

  // Notify staff of new complaint
  notifyStaffOfComplaint: (complaintData) =>
    notificationAPI.post('/notifications/staff/new-complaint', complaintData),
};

export default notificationService;
