const Notification = require('../models/Notification');
const User = require('../models/User');
const Complaint = require('../models/Complaint');

// Get all notifications for a user
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ recipient: req.user.id })
      .populate('complaint')
      .populate('recipient', 'name email')
      .sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Get unread notification count
exports.getUnreadCount = async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      recipient: req.user.id,
      read: false,
    });
    res.json({ unreadCount: count });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Mark notification as read
exports.markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    notification.read = true;
    await notification.save();
    res.json(notification);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Delete notification
exports.deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' });
    }

    await Notification.findByIdAndDelete(req.params.id);
    res.json({ message: 'Notification deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Create notification
exports.createNotification = async (req, res) => {
  try {
    const { recipientId, complaintId, type, title, message } = req.body;

    const notification = new Notification({
      recipient: recipientId,
      complaint: complaintId,
      type,
      title,
      message,
    });

    await notification.save();
    await notification.populate('complaint');
    res.json(notification);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Notify staff of new complaint
exports.notifyStaffOfComplaint = async (req, res) => {
  try {
    const { complaintId, complaintTitle, complaintDescription, category } = req.body;

    // Find all staff members
    const staffMembers = await User.find({ role: 'staff' });

    // Send notification to all staff
    const notifications = await Promise.all(
      staffMembers.map((staff) =>
        Notification.create({
          recipient: staff._id,
          complaint: complaintId,
          type: 'new_complaint',
          title: 'New Complaint Assigned',
          message: `New ${category} complaint: ${complaintTitle}`,
        })
      )
    );

    res.json({
      success: true,
      message: `Notified ${staffMembers.length} staff members`,
      notifications,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

const sendReminderNotificationsInternal = async () => {
  const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const oldComplaints = await Complaint.find({
    status: 'pending',
    createdAt: { $lt: twentyFourHoursAgo },
  }).populate('submittedBy');

  const reminders = [];

  for (const complaint of oldComplaints) {
    const existingReminder = await Notification.findOne({
      complaint: complaint._id,
      type: 'reminder',
      reminderSentAt: { $exists: true, $ne: null },
    });

    if (!existingReminder) {
      const reminder = await Notification.create({
        recipient: complaint.submittedBy._id,
        complaint: complaint._id,
        type: 'reminder',
        title: 'Complaint Status Reminder',
        message: `Your complaint "${complaint.title}" has been pending for more than 24 hours.`,
        reminderSentAt: new Date(),
      });

      reminders.push(reminder);
    }
  }

  return reminders;
};

// Send reminder notifications (for pending complaints older than 24 hours)
exports.sendReminderNotifications = async (req, res) => {
  try {
    const reminders = await sendReminderNotificationsInternal();

    res.json({
      success: true,
      message: `Sent ${reminders.length} reminder notifications`,
      reminders,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.sendReminderNotificationsInternal = sendReminderNotificationsInternal;

// Get staff notifications
exports.getStaffNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      recipient: req.user.id,
      type: 'new_complaint',
    })
      .populate('complaint')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json(notifications);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
