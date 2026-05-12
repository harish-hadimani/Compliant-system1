const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  recipient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  complaint: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Complaint',
  },
  type: {
    type: String,
    enum: ['new_complaint', 'status_update', 'reminder', 'assignment', 'info'],
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  read: {
    type: Boolean,
    default: false,
  },
  notifiedAt: {
    type: Date,
    default: Date.now,
  },
  reminderSentAt: {
    type: Date,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Notification', notificationSchema);
