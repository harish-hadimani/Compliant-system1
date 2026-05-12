import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const sampleNotifications = [
  { _id: 'notif-1', title: 'Fee reminder', message: 'Your fee payment is due in 5 days.', createdAt: '2026-05-12T08:30:00.000Z', read: false },
  { _id: 'notif-2', title: 'New announcement', message: 'Library hours have been updated for exams.', createdAt: '2026-05-11T12:00:00.000Z', read: true },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(sampleNotifications);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/notifications').then((response) => setNotifications(response.data)).catch(() => setNotifications(sampleNotifications));
  }, []);

  const toggleRead = (index) => {
    const item = notifications[index];
    if (!item || !item._id) {
      // fallback to optimistic toggle
      setNotifications((prev) => prev.map((it, idx) => idx === index ? { ...it, read: !it.read } : it));
      return;
    }

    // Call backend to mark as read
    api.put(`/notifications/${item._id}/read`).then((res) => {
      setNotifications((prev) => prev.map((it, idx) => idx === index ? { ...it, read: true } : it));
    }).catch(() => {
      // If API fails, toggle locally
      setNotifications((prev) => prev.map((it, idx) => idx === index ? { ...it, read: !it.read } : it));
    });
  };

  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Notifications</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Alerts & Reminders</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Review active alerts and campus reminders sent to your account.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-[1.5fr_0.8fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Status</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">{unreadCount} unread</h2>
            <p className="mt-2 text-sm text-slate-400">Mark notifications as read or unread to keep track of important updates.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Action</p>
            <p className="mt-3 text-white">Use the action buttons on each notification card.</p>
          </div>
        </div>

        <div className="space-y-4">
          {notifications.length ? (
            notifications.map((item, index) => (
              <div
                key={`${item._id || index}`}
                className={`rounded-[2rem] border p-6 shadow-xl transition hover:-translate-y-1 ${item.read ? 'border-white/10 bg-slate-900/80' : 'border-cyan-500/30 bg-slate-950/90'}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-white">{item.title || 'Notification'}</h2>
                    <p className="mt-2 text-sm text-slate-400">{new Date(item.createdAt || item.date || Date.now()).toLocaleString()}</p>
                  </div>
                  <span className={`rounded-full px-3 py-2 text-xs uppercase tracking-[0.16em] ${item.read ? 'bg-slate-700 text-slate-300' : 'bg-emerald-500/15 text-emerald-200'}`}>
                    {item.read ? 'Read' : 'Unread'}
                  </span>
                </div>
                <p className="mt-5 text-slate-300">{item.message || item.description || 'No additional information'}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleRead(index)}
                    className="rounded-3xl bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/20"
                  >
                    Mark as {item.read ? 'Unread' : 'Read'}
                  </button>
                  <button
                    type="button"
                    className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10"
                  >
                    View details
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">No notifications available.</div>
          )}
        </div>
      </div>
    </div>
  );
}
