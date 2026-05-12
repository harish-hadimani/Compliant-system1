import { useState, useEffect } from 'react';
import { complaintsAPI } from './api';
import { notificationService } from './services/notificationService';

export default function StaffDashboard({ onBack, user }) {
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchComplaints();
    fetchNotifications();
    const interval = window.setInterval(fetchNotifications, 10000);
    return () => window.clearInterval(interval);
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await complaintsAPI.getComplaints();
      // Filter complaints assigned to this staff member
      const assignedComplaints = response.data.filter(
        (c) => c.assignedTo && c.assignedTo._id === user.id
      );
      setComplaints(assignedComplaints);
      filterComplaints(assignedComplaints, 'all');
      setLoading(false);
    } catch (error) {
      console.error('Error fetching complaints:', error);
      setLoading(false);
    }
  };

  const fetchNotifications = async () => {
    try {
      const response = await notificationService.getStaffNotifications();
      const notificationsFromServer = response.data.map((notification) => ({
        id: notification._id,
        type: notification.type === 'new_complaint' ? 'new' : notification.type,
        message: notification.message,
        time: new Date(notification.createdAt).toLocaleString(),
        read: notification.read,
      }));
      setNotifications(notificationsFromServer);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const filterComplaints = (data, filter) => {
    let filtered = data;

    if (filter === 'pending') {
      filtered = data.filter((c) => c.status === 'pending');
    } else if (filter === 'in-progress') {
      filtered = data.filter((c) => c.status === 'in-progress');
    } else if (filter === 'resolved') {
      filtered = data.filter((c) => c.status === 'resolved');
    }

    setFilteredComplaints(filtered);
  };

  useEffect(() => {
    filterComplaints(complaints, activeFilter);
  }, [activeFilter, complaints]);

  const handleStatusChange = async (complaintId, newStatusValue) => {
    try {
      await complaintsAPI.updateComplaint(complaintId, { status: newStatusValue });
      fetchComplaints();
      setSelectedComplaint(null);
      setNotifications([
        {
          id: Date.now(),
          type: 'update',
          message: `Complaint status updated to "${newStatusValue}"`,
          time: 'now',
        },
        ...notifications,
      ]);
    } catch (error) {
      console.error('Error updating complaint:', error);
    }
  };

  const getStatistics = () => {
    return {
      total: complaints.length,
      pending: complaints.filter((c) => c.status === 'pending').length,
      inProgress: complaints.filter((c) => c.status === 'in-progress').length,
      resolved: complaints.filter((c) => c.status === 'resolved').length,
    };
  };

  const dismissNotification = async (id) => {
    try {
      await notificationService.markAsRead(id);
    } catch (error) {
      console.error('Error marking notification read:', error);
    }
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const stats = getStatistics();

  const StatCard = ({ label, value, color, icon }) => (
    <div className={`rounded-2xl border border-white/10 bg-gradient-to-br ${color} p-6 shadow-lg`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-300">{label}</p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
    </div>
  );

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500/20 text-red-300';
      case 'high':
        return 'bg-orange-500/20 text-orange-300';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-300';
      default:
        return 'bg-green-500/20 text-green-300';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-slate-500/20 text-slate-300';
      case 'in-progress':
        return 'bg-blue-500/20 text-blue-300';
      case 'resolved':
        return 'bg-emerald-500/20 text-emerald-300';
      case 'closed':
        return 'bg-violet-500/20 text-violet-300';
      default:
        return 'bg-slate-500/20 text-slate-300';
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'new':
        return '📌';
      case 'urgent':
        return '🚨';
      case 'update':
        return '✅';
      default:
        return '📢';
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="inline-flex h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-purple-400"></div>
          <p className="mt-4 text-slate-400">Loading complaints...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-900/95 backdrop-blur">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden rounded-lg bg-white/10 p-2 hover:bg-white/20"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <h1 className="text-2xl font-bold">Staff Dashboard</h1>
              <p className="text-sm text-slate-400">Your Assigned Complaints</p>
            </div>
          </div>
          <button
            onClick={onBack}
            className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-600"
          >
            Back to Dashboard
          </button>
        </div>
      </header>

      <div className="flex gap-6 p-6">
        {/* Sidebar with Navigation */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 border-r border-white/10 bg-slate-900/95 backdrop-blur transition-transform lg:relative lg:top-0 lg:translate-x-0 lg:h-auto`}
        >
          <nav className="space-y-2 p-4">
            <button
              onClick={() => {
                setActiveFilter('all');
                setSidebarOpen(false);
              }}
              className={`w-full rounded-lg px-4 py-3 text-left transition ${
                activeFilter === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              All Complaints
            </button>
            <button
              onClick={() => {
                setActiveFilter('pending');
                setSidebarOpen(false);
              }}
              className={`w-full rounded-lg px-4 py-3 text-left transition ${
                activeFilter === 'pending'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => {
                setActiveFilter('in-progress');
                setSidebarOpen(false);
              }}
              className={`w-full rounded-lg px-4 py-3 text-left transition ${
                activeFilter === 'in-progress'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              In Progress
            </button>
            <button
              onClick={() => {
                setActiveFilter('resolved');
                setSidebarOpen(false);
              }}
              className={`w-full rounded-lg px-4 py-3 text-left transition ${
                activeFilter === 'resolved'
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              Resolved
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Statistics Cards */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Total Assigned"
              value={stats.total}
              icon="📋"
              color="from-slate-700 to-slate-800"
            />
            <StatCard
              label="Pending"
              value={stats.pending}
              icon="⏳"
              color="from-yellow-700 to-yellow-800"
            />
            <StatCard
              label="In Progress"
              value={stats.inProgress}
              icon="⚙️"
              color="from-blue-700 to-blue-800"
            />
            <StatCard
              label="Resolved"
              value={stats.resolved}
              icon="✅"
              color="from-emerald-700 to-emerald-800"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Complaints Section */}
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur">
                <div className="border-b border-white/10 px-6 py-4">
                  <h2 className="text-xl font-bold text-white">
                    {activeFilter === 'all'
                      ? 'All Complaints'
                      : activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1).replace('-', ' ')}
                  </h2>
                </div>

                {filteredComplaints.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-slate-400">No complaints found</p>
                  </div>
                ) : (
                  <div className="divide-y divide-white/10">
                    {filteredComplaints.map((complaint) => (
                      <div
                        key={complaint._id}
                        className="border-l-4 border-purple-500 p-4 transition hover:bg-slate-800/50"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="font-semibold text-white">{complaint.title}</h3>
                            <p className="mt-1 text-sm text-slate-400">{complaint.description.substring(0, 80)}...</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getPriorityColor(complaint.priority)}`}>
                                {complaint.priority}
                              </span>
                              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(complaint.status)}`}>
                                {complaint.status}
                              </span>
                              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">
                                {complaint.category}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedComplaint(complaint);
                              setNewStatus(complaint.status);
                            }}
                            className="whitespace-nowrap rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-700"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Notifications Section */}
            <aside className="lg:col-span-1">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur">
                <div className="border-b border-white/10 px-6 py-4">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-white">Notifications</h2>
                    {notifications.length > 0 && (
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
                        {notifications.length}
                      </span>
                    )}
                  </div>
                </div>

                {notifications.length === 0 ? (
                  <div className="p-6 text-center">
                    <p className="text-slate-400">No notifications</p>
                  </div>
                ) : (
                  <div className="divide-y divide-white/10">
                    {notifications.map((notification) => (
                      <div key={notification.id} className="p-4 transition hover:bg-slate-800/50">
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-white">{notification.message}</p>
                            <p className="mt-1 text-xs text-slate-400">{notification.time}</p>
                          </div>
                          <button
                            onClick={() => dismissNotification(notification.id)}
                            className="text-slate-500 hover:text-slate-300"
                          >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </main>
      </div>

      {/* Complaint Details Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">{selectedComplaint.title}</h2>
                <p className="mt-2 text-slate-400">{selectedComplaint.description}</p>
              </div>
              <button
                onClick={() => setSelectedComplaint(null)}
                className="text-slate-400 hover:text-white"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 border-t border-white/10 pt-6">
              {/* Complaint Details */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-400">Category</p>
                  <p className="mt-1 font-medium text-white">{selectedComplaint.category}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Priority</p>
                  <p className={`mt-1 inline-flex rounded-full px-3 py-1 text-sm font-medium ${getPriorityColor(selectedComplaint.priority)}`}>
                    {selectedComplaint.priority}
                  </p>
                </div>
              </div>

              {selectedComplaint.location && (
                <div>
                  <p className="text-sm text-slate-400">Location</p>
                  <p className="mt-1 font-medium text-white">{selectedComplaint.location}</p>
                </div>
              )}

              <div>
                <p className="text-sm text-slate-400">Current Status</p>
                <p className={`mt-1 inline-flex rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(selectedComplaint.status)}`}>
                  {selectedComplaint.status}
                </p>
              </div>

              {/* Status Change */}
              <div className="border-t border-white/10 pt-4">
                <label className="text-sm font-medium text-slate-300">Update Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-white/10 bg-slate-950 px-4 py-2 text-white focus:border-purple-500 focus:outline-none"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6">
                <button
                  onClick={() => {
                    if (newStatus !== selectedComplaint.status) {
                      handleStatusChange(selectedComplaint._id, newStatus);
                    }
                  }}
                  disabled={newStatus === selectedComplaint.status}
                  className="flex-1 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Update Status
                </button>
                <button
                  onClick={() => setSelectedComplaint(null)}
                  className="flex-1 rounded-lg border border-white/10 px-4 py-2 font-medium text-slate-300 transition hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
