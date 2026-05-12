// Cron jobs for background tasks
const cron = require('node-cron');
const { sendReminderNotificationsInternal } = require('../controllers/notificationController');

// Run reminder notifications every 24 hours at 9 AM
const scheduleReminderNotifications = () => {
  cron.schedule('0 9 * * *', async () => {
    console.log('Running scheduled reminder notifications...');
    try {
      const reminders = await sendReminderNotificationsInternal();
      console.log(`Sent ${reminders.length} reminder notifications`);
    } catch (error) {
      console.error('Error in scheduled task:', error);
    }
  });

  console.log('Reminder notification job scheduled for 9 AM daily');
};

module.exports = {
  scheduleReminderNotifications,
};
