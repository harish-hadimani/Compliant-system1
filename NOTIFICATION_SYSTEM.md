# Notification System Documentation

## Overview
A comprehensive real-time notification system for the complaint management application with support for success messages, staff notifications, and reminder notifications.

## Features Implemented

### 1. **Success Popup After Complaint Submit**
- Toast notification appears when a complaint is successfully submitted
- Automatically disappears after 5 seconds
- Success icon (✅) with green color scheme
- Can be manually dismissed

### 2. **Staff Notification on New Complaint**
- When a complaint is submitted, all staff members are notified
- Notification includes complaint title, description, and category
- Staff can view new complaint notifications in their dashboard
- Real-time notification on Admin and Staff panels

### 3. **Reminder Notification After 24 Hours**
- Automatic reminder for pending complaints older than 24 hours
- Reminder notification is sent to the complaint submitter
- Only sent once per complaint to avoid duplicates
- Scheduled to run daily at 9 AM (configurable)

### 4. **Real-time Notification UI**
- Toast notification component that displays at top-right
- Different colors for different notification types:
  - ✅ **Success** (Green) - Successful actions
  - ❌ **Error** (Red) - Error messages
  - ⚠️ **Warning** (Amber) - Warning messages
  - ℹ️ **Info** (Blue) - Informational messages
- Smooth slide-in animation from right
- Manual dismiss button on each notification
- Auto-dismiss after configurable duration

### 5. **React Frontend + Node.js Backend Logic**

#### Frontend Components:
- **NotificationContext.jsx** - Context API for managing notifications state
- **NotificationToast.jsx** - Toast UI component
- **useNotification.js** - Custom hook for easy access to notification functions
- **notificationService.js** - Service for API calls

#### Backend:
- **Notification Model** - MongoDB schema for storing notifications
- **notificationController.js** - Business logic for notifications
- **notificationRoutes.js** - API endpoints
- **cronJobs.js** - Background job scheduler for reminders

## API Endpoints

### Get Notifications
```
GET /api/notifications
Authorization: Bearer {token}
Response: [{ id, recipient, complaint, type, title, message, read, createdAt }]
```

### Get Unread Count
```
GET /api/notifications/unread-count
Authorization: Bearer {token}
Response: { unreadCount: number }
```

### Get Staff Notifications
```
GET /api/notifications/staff
Authorization: Bearer {token}
Response: [notification objects]
```

### Create Notification
```
POST /api/notifications
Authorization: Bearer {token}
Body: { recipientId, complaintId, type, title, message }
```

### Notify Staff of New Complaint
```
POST /api/notifications/staff/new-complaint
Authorization: Bearer {token}
Body: { complaintId, complaintTitle, complaintDescription, category }
```

### Send Reminder Notifications
```
POST /api/notifications/send-reminders
Response: { success: true, reminders: [] }
```

### Mark Notification as Read
```
PUT /api/notifications/{notificationId}/read
Authorization: Bearer {token}
```

### Delete Notification
```
DELETE /api/notifications/{notificationId}
Authorization: Bearer {token}
```

## Usage Examples

### React Component Usage
```jsx
import { useNotification } from './hooks/useNotification';

function MyComponent() {
  const { showSuccess, showError, showWarning, showInfo } = useNotification();

  const handleAction = () => {
    showSuccess('Action completed successfully!');
  };

  const handleError = () => {
    showError('Something went wrong!');
  };

  return (
    <button onClick={handleAction}>Success</button>
  );
}
```

### Using Notification Service
```jsx
import notificationService from './services/notificationService';

// Get all notifications
const notifications = await notificationService.getNotifications();

// Notify staff of new complaint
await notificationService.notifyStaffOfComplaint({
  complaintId: '123',
  complaintTitle: 'Issue Title',
  complaintDescription: 'Issue Description',
  category: 'infrastructure'
});

// Send reminders
await notificationService.sendReminderNotifications();
```

## Notification Types

| Type | Icon | Color | Use Case |
|------|------|-------|----------|
| success | ✅ | Green | Successful actions |
| error | ❌ | Red | Error messages |
| warning | ⚠️ | Amber | Warning messages |
| info | ℹ️ | Blue | Informational messages |

## Database Schema

### Notification Model
```javascript
{
  recipient: ObjectId,        // User ID
  complaint: ObjectId,        // Complaint ID
  type: String,              // 'new_complaint', 'status_update', 'reminder', 'assignment', 'info'
  title: String,             // Notification title
  message: String,           // Notification message
  read: Boolean,             // Read status
  reminderSentAt: Date,      // When reminder was sent (for tracking)
  createdAt: Date,
  updatedAt: Date
}
```

## Configuration

### Toast Duration
Default auto-dismiss time is 5000ms (5 seconds). To customize:
```jsx
showSuccess('Message', 10000); // 10 seconds
showError('Error message', null); // Never auto-dismiss
```

### Reminder Schedule
Edit `backend/jobs/cronJobs.js` to change reminder schedule:
```javascript
// Current: 9 AM daily
cron.schedule('0 9 * * *', ...)

// Alternative examples:
// Every 6 hours: '0 */6 * * *'
// Every day at 3 PM: '0 15 * * *'
// Every Monday at 9 AM: '0 9 * * 1'
```

## Integration Points

1. **StudentComplaintForm.jsx** - Integrated ✅
   - Shows success notification on submit
   - Shows error notification on failure
   - Notifies staff of new complaint

2. **Can be integrated into:**
   - InfrastructureComplaintForm.jsx
   - CleaningComplaintForm.jsx
   - StaffComplaintForm.jsx
   - EmergencyComplaintPage.jsx
   - AdminDashboard.jsx
   - StaffDashboard.jsx

## Testing

### Test Success Notification
1. Submit a complaint from StudentComplaintForm
2. Should see green toast notification

### Test Error Notification
1. Try submitting with empty fields
2. Should see red error toast

### Test Staff Notification
1. Submit a new complaint
2. Log in as staff member
3. Check Staff Dashboard - should see new complaint notification

### Test Reminder Notification
1. Submit a complaint
2. Wait for 24 hours or trigger manually via `/api/notifications/send-reminders`
3. Original submitter should receive reminder notification

## Performance Considerations

- Notifications are stored in MongoDB for persistence
- Read status is tracked for unread count optimization
- Cron job runs asynchronously in background
- Toast notifications are client-side only (no DB storage needed for UI)
- Consider implementing pagination for notification lists

## Security

- All notification endpoints require authentication
- Users can only see their own notifications
- Sensitive data is not included in notifications
- Reminders are only sent once per complaint

## Future Enhancements

1. Email notifications via Nodemailer
2. SMS notifications via Twilio
3. Push notifications via Firebase Cloud Messaging
4. Notification preferences (disable certain types)
5. Notification categories (filter by type)
6. Notification sound alerts
7. Real-time socket.io notifications
8. Notification templates
