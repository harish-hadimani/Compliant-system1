import { useState, useEffect } from 'react';
import { complaintsAPI } from './api';

export default function AdminDashboard({ onBack, user }) {
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [assignedStaff, setAssignedStaff] = useState('');

  useEffect(() => {
    fetchComplaints();
    const intervalId = setInterval(fetchComplaints, 15000);

    const handleStorage = (event) => {
      if (event.key === 'complaintUpdatedAt') {
        fetchComplaints();
      }
    };

    window.addEventListener('storage', handleStorage);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await complaintsAPI.getComplaints();
      setComplaints(response.data);
      filterComplaints(response.data, 'all');
      setLoading(false);
    } catch (error) {
      console.error('Error fetching complaints:', error);
      setLoading(false);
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
    } else if (filter === 'urgent') {
      filtered = data.filter((c) => c.priority === 'urgent');
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (c) =>
          c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredComplaints(filtered);
  };

  useEffect(() => {
    filterComplaints(complaints, activeFilter);
  }, [searchTerm, activeFilter, complaints]);

  const handleStatusChange = async (complaintId, newStatusValue) => {
    try {
      await complaintsAPI.updateComplaint(complaintId, { status: newStatusValue });
      fetchComplaints();
      setSelectedComplaint(null);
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
      urgent: complaints.filter((c) => c.priority === 'urgent').length,
    };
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

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="inline-flex h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400"></div>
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
              <h1 className="text-2xl font-bold">Complaint Management</h1>
              <p className="text-sm text-slate-400">Admin Dashboard</p>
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

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 border-r border-white/10 bg-slate-900/95 backdrop-blur transition-transform lg:relative lg:top-0 lg:translate-x-0`}
        >
          <nav className="space-y-2 p-4">
            <button
              onClick={() => {
                setActiveFilter('all');
                setSidebarOpen(false);
              }}
              className={`w-full rounded-lg px-4 py-3 text-left transition ${
                activeFilter === 'all'
                  ? 'bg-cyan-600 text-white'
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
                  ? 'bg-cyan-600 text-white'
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
                  ? 'bg-cyan-600 text-white'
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
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              Resolved
            </button>
            <button
              onClick={() => {
                setActiveFilter('urgent');
                setSidebarOpen(false);
              }}
              className={`w-full rounded-lg px-4 py-3 text-left transition ${
                activeFilter === 'urgent'
                  ? 'bg-red-600 text-white'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              Urgent Issues
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Statistics Cards */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <StatCard
              label="Total Complaints"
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
            <StatCard
              label="Urgent"
              value={stats.urgent}
              icon="🚨"
              color="from-red-700 to-red-800"
            />
          </div>

          {/* Search and Filter */}
          <div className="mb-6 rounded-2xl border border-white/10 bg-slate-900/95 p-4 backdrop-blur">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <input
                type="text"
                placeholder="Search complaints by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full flex-1 rounded-lg border border-white/10 bg-slate-950 px-4 py-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
              />
              <button
                onClick={fetchComplaints}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-white transition hover:bg-cyan-700"
              >
                Refresh complaints
              </button>
            </div>
          </div>

          {/* Complaints Table */}
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 backdrop-blur">
            {filteredComplaints.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-slate-400">No complaints found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-white/10 bg-slate-950">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Title</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Category</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Priority</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredComplaints.map((complaint) => (
                      <tr
                        key={complaint._id}
                        className="transition hover:bg-slate-800/50"
                      >
                        <td className="px-6 py-4">
                          <p className="font-medium text-white">{complaint.title}</p>
                          <p className="text-sm text-slate-400">{complaint.description.substring(0, 50)}...</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm text-slate-300">
                            {complaint.category}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${getPriorityColor(complaint.priority)}`}>
                            {complaint.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${getStatusColor(complaint.status)}`}>
                            {complaint.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => setSelectedComplaint(complaint)}
                            className="rounded-lg bg-cyan-600 px-3 py-1 text-sm font-medium text-white transition hover:bg-cyan-700"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Modal for Managing Complaint */}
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
                  {/* Category and Priority Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-slate-400">Category</p>
                      <p className="mt-1 text-white">{selectedComplaint.category}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Priority</p>
                      <p className={`mt-1 inline-flex rounded-full px-3 py-1 text-sm font-medium ${getPriorityColor(selectedComplaint.priority)}`}>
                        {selectedComplaint.priority}
                      </p>
                    </div>
                  </div>

                  {/* Location */}
                  {selectedComplaint.location && (
                    <div>
                      <p className="text-sm text-slate-400">Location</p>
                      <p className="mt-1 text-white">{selectedComplaint.location}</p>
                    </div>
                  )}

                  {/* Status Change */}
                  <div>
                    <label className="text-sm font-medium text-slate-300">Change Status</label>
                    <select
                      value={selectedComplaint.status}
                      onChange={(e) => setNewStatus(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/10 bg-slate-950 px-4 py-2 text-white focus:border-cyan-500 focus:outline-none"
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>

                  {/* Assign Staff */}
                  <div>
                    <label className="text-sm font-medium text-slate-300">Assign Staff</label>
                    <input
                      type="text"
                      placeholder="Enter staff name or ID..."
                      value={assignedStaff}
                      onChange={(e) => setAssignedStaff(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/10 bg-slate-950 px-4 py-2 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-6">
                    <button
                      onClick={() => {
                        if (newStatus) {
                          handleStatusChange(selectedComplaint._id, newStatus);
                        }
                      }}
                      disabled={!newStatus}
                      className="flex-1 rounded-lg bg-cyan-600 px-4 py-2 font-medium text-white transition hover:bg-cyan-700 disabled:opacity-50"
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
        </main>
      </div>
    </div>
  );
}
