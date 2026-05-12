import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const sampleRequests = [
  { applicant: 'Ananya Sharma', leaveType: 'Hostel Leave', startDate: '2026-10-14', endDate: '2026-10-16', reason: 'Family event', status: 'Approved', submittedAt: '2026-10-03', parentContact: '9999999999' },
  { applicant: 'Rohan Gupta', leaveType: 'Gate Pass', startDate: '2026-10-12', endDate: '2026-10-12', reason: 'Medical appointment', status: 'Pending', submittedAt: '2026-10-04', parentContact: '8888888888' },
];

export default function HostelLeave() {
  const [requests, setRequests] = useState(sampleRequests);
  const [formData, setFormData] = useState({ leaveType: 'Hostel Leave', startDate: '', endDate: '', reason: '', parentContact: '', applicant: 'You' });
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getLeaveRequests().then((response) => setRequests(response.data)).catch(() => setRequests(sampleRequests));
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const newRequest = {
      ...formData,
      submittedAt: new Date().toISOString(),
      status: 'Pending',
    };
    setRequests([newRequest, ...requests]);
    setFormData({ leaveType: 'Hostel Leave', startDate: '', endDate: '', reason: '', parentContact: '', applicant: 'You' });
    setSuccessMessage('Leave request submitted successfully!');
    setTimeout(() => setSuccessMessage(''), 4500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Hostel Leave / Gate Pass</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Leave Request Tracker</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Track the status of gate passes and hostel leave applications.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.75fr_0.45fr]">
          <section className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <h2 className="text-2xl font-semibold text-white">Request Leave</h2>
            <p className="mt-2 text-sm text-slate-400">Submit a hostel leave or gate pass request with details and contact information.</p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="text-sm font-medium text-slate-200">Leave Type</label>
                <select
                  value={formData.leaveType}
                  onChange={(e) => setFormData({ ...formData, leaveType: e.target.value })}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                >
                  <option>Hostel Leave</option>
                  <option>Gate Pass</option>
                </select>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-slate-200">Start Date</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-200">End Date</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-200">Reason</label>
                <textarea
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  rows="4"
                  required
                  placeholder="Reason for leave or gate pass request"
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-200">Parent Contact</label>
                <input
                  type="text"
                  value={formData.parentContact}
                  onChange={(e) => setFormData({ ...formData, parentContact: e.target.value })}
                  placeholder="Parent or guardian phone number"
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                  required
                />
              </div>
              <button type="submit" className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400">
                Submit Request
              </button>
              {successMessage && <p className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{successMessage}</p>}
            </form>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Request status</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                <p className="text-sm text-slate-400">Total requests</p>
                <p className="mt-2 text-3xl font-semibold text-white">{requests.length}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                <p className="text-sm text-slate-400">Pending approval</p>
                <p className="mt-2 text-3xl font-semibold text-amber-300">{requests.filter((r) => r.status === 'Pending').length}</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-8 space-y-6">
          {requests.length ? (
            requests.map((request, index) => (
              <div key={`${request.applicant}-${index}`} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl transition hover:-translate-y-1">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-white">{request.leaveType}</h2>
                    <p className="mt-2 text-sm text-slate-400">By {request.applicant}</p>
                  </div>
                  <span className={`rounded-full px-3 py-2 text-xs uppercase tracking-[0.16em] ${request.status === 'Approved' ? 'bg-emerald-500/15 text-emerald-200' : request.status === 'Pending' ? 'bg-amber-500/15 text-amber-200' : 'bg-rose-500/15 text-rose-200'}`}>
                    {request.status}
                  </span>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 text-slate-300">
                  <div>
                    <p className="text-sm">Period</p>
                    <p className="mt-2 text-white">{new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm">Submitted</p>
                    <p className="mt-2 text-white">{new Date(request.submittedAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <p className="mt-4 text-slate-300">Reason: {request.reason}</p>
                <p className="mt-4 text-sm text-slate-400">Parent Contact: {request.parentContact}</p>
              </div>
            ))
          ) : (
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">No leave requests found.</div>
          )}
        </div>
      </div>
    </div>
  );
}
