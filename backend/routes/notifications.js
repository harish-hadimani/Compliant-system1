const express = require('express');
const router = express.Router();
const {
  getNotifications,
  getUnreadCount,
  markAsRead,
  deleteNotification,
  createNotification,
  notifyStaffOfComplaint,
  sendReminderNotifications,
  getStaffNotifications,
} = require('../controllers/notificationController');
const auth = require('../middleware/auth');

// Get user's notifications
router.get('/', auth, getNotifications);

// Get unread count
router.get('/unread-count', auth, getUnreadCount);

// Get staff notifications
router.get('/staff', auth, getStaffNotifications);

// Create notification
router.post('/', auth, createNotification);

// Notify staff of new complaint
router.post('/staff/new-complaint', auth, notifyStaffOfComplaint);

// Send reminder notifications
router.post('/send-reminders', sendReminderNotifications);

// Mark notification as read
router.put('/:id/read', auth, markAsRead);

// Delete notification
router.delete('/:id', auth, deleteNotification);

module.exports = router;
