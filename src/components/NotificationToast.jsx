import { useContext } from 'react';
import { NotificationContext } from '../context/NotificationContext';

export default function NotificationToast() {
  const { notifications, removeNotification } = useContext(NotificationContext);

  console.log('NotificationToast rendering, notifications:', notifications);

  const getNotificationStyles = (type) => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-emerald-600',
          icon: '✅',
          border: 'border-emerald-500',
        };
      case 'error':
        return {
          bg: 'bg-red-600',
          icon: '❌',
          border: 'border-red-500',
        };
      case 'warning':
        return {
          bg: 'bg-amber-600',
          icon: '⚠️',
          border: 'border-amber-500',
        };
      case 'info':
      default:
        return {
          bg: 'bg-blue-600',
          icon: 'ℹ️',
          border: 'border-blue-500',
        };
    }
  };

  if (!notifications.length) {
    return null;
  }

  return (
    <div className="fixed right-4 top-4 z-[9999] flex flex-col gap-3">
      {notifications.map((notification) => {
        const styles = getNotificationStyles(notification.type);
        return (
          <div
            key={notification.id}
            className={`flex items-center gap-3 rounded-2xl border ${styles.border} ${styles.bg} px-4 py-3 shadow-xl text-white`}
          >
            <span className="text-xl">{styles.icon}</span>
            <span className="flex-1 text-sm font-medium">{notification.message}</span>
            <button
              onClick={() => removeNotification(notification.id)}
              className="text-white hover:opacity-80"
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
}
