import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const categories = ['Classroom', 'Cafeteria', 'Hostel', 'Transport', 'Course Content'];

export default function Feedback() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ category: categories[0], rating: 4, message: '' });
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getFeedback().then((response) => setFeedbackList(response.data)).catch(() => setFeedbackList([])).finally(() => setLoading(false));
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const newFeedback = {
      category: formData.category,
      message: formData.message,
      submittedBy: 'You',
      submittedAt: new Date().toISOString(),
      status: 'Open',
      response: '',
      rating: formData.rating,
    };
    setFeedbackList([newFeedback, ...feedbackList]);
    setFormData({ category: categories[0], rating: 4, message: '' });
    setSuccessMessage('Feedback submitted successfully!');
    setTimeout(() => setSuccessMessage(''), 4500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Feedback</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Student Feedback</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Submit your feedback and review recent campus comments.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.75fr_0.5fr]">
          <section className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <h2 className="text-2xl font-semibold text-white">Submit Feedback</h2>
            <p className="mt-2 text-sm text-slate-400">Share suggestions, issues, or praise with your campus team.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="text-sm font-medium text-slate-200">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-200">Rating</label>
                <div className="mt-3 flex items-center gap-3">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: value })}
                      className={`rounded-full px-4 py-2 text-sm transition ${formData.rating === value ? 'bg-cyan-500 text-white' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-200">Feedback</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows="5"
                  required
                  placeholder="Describe feedback, issue or request..."
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                />
              </div>

              <button
                type="submit"
                className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
              >
                Submit Feedback
              </button>

              {successMessage && (
                <p className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{successMessage}</p>
              )}
            </form>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Feedback summary</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                <p className="text-sm text-slate-400">Total responses</p>
                <p className="mt-2 text-3xl font-semibold text-white">{feedbackList.length}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                <p className="text-sm text-slate-400">Latest category</p>
                <p className="mt-2 text-2xl font-semibold text-white">{feedbackList[0]?.category || '—'}</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-8 space-y-6">
          {loading ? (
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">Loading feedback submissions...</div>
          ) : feedbackList.length ? (
            feedbackList.map((item, index) => (
              <div key={`${item.submittedBy}-${index}`} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl transition hover:-translate-y-1">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-white">{item.category}</h2>
                    <p className="mt-2 text-sm text-slate-400">Submitted by {item.submittedBy}</p>
                  </div>
                  <span className={`rounded-full px-3 py-2 text-xs uppercase tracking-[0.16em] ${item.status === 'Open' ? 'bg-amber-500/15 text-amber-200' : 'bg-emerald-500/15 text-emerald-200'}`}>
                    {item.status}
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                  <span>Rating: {item.rating || 0}/5</span>
                  <span>Submitted on {new Date(item.submittedAt || Date.now()).toLocaleDateString()}</span>
                </div>
                <p className="mt-5 text-slate-300">{item.message}</p>
                {item.response && <p className="mt-4 text-sm text-slate-400">Response: {item.response}</p>}
              </div>
            ))
          ) : (
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">No feedback items to display.</div>
          )}
        </div>
      </div>
    </div>
  );
}
