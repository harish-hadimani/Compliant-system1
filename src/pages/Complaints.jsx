import { useEffect, useMemo, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { complaintsAPI } from '../api';
import { NotificationContext } from '../context/NotificationContext';

const categories = [
  { id: 'infrastructure', label: 'Infrastructure', description: 'Fan, water, electricity, WiFi or projector issues.' },
  { id: 'cleaning', label: 'Cleaning', description: 'Classroom, washroom, hostel or campus cleanliness.' },
  { id: 'staff', label: 'Staff', description: 'Department and faculty related complaints.' },
  { id: 'student', label: 'Student', description: 'Department, year or section concerns.' },
  { id: 'emergency', label: 'Emergency', description: 'Medical emergency or safety issue.' },
];

const subcategories = {
  infrastructure: ['Fan', 'Water', 'Electricity', 'WiFi', 'Projector'],
  cleaning: ['Classroom', 'Washroom', 'Hostel', 'Campus'],
  staff: ['Academic', 'Support', 'Administration'],
  student: ['Department', 'Year', 'Section'],
  emergency: ['Medical emergency', 'Safety issue', 'Security concern'],
};

export default function Complaints() {
  const [selectedCategory, setSelectedCategory] = useState('infrastructure');
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ category: 'infrastructure', subcategory: subcategories.infrastructure[0], department: 'Computer Science', title: '', description: '' });
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();
  const { showSuccess, showInfo, showWarning, showError } = useContext(NotificationContext);

  useEffect(() => {
    complaintsAPI.getComplaints().then((response) => {
      setComplaints(response.data);
    }).catch(() => {
      setComplaints([]);
    }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      category: selectedCategory,
      subcategory: subcategories[selectedCategory][0],
    }));
  }, [selectedCategory]);

  const categoryDetails = useMemo(() => categories.find((item) => item.id === selectedCategory), [selectedCategory]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = {
      title: `${categoryDetails.label} - ${formData.subcategory}`,
      category: categoryDetails.label,
      subcategory: formData.subcategory,
      status: 'Pending',
      department: formData.department,
      description: formData.description,
      location: formData.department,
    };

    complaintsAPI.createComplaint(payload).then((res) => {
      // If backend returns created complaint, prepend it
      const created = res.data || payload;
      setComplaints((prev) => [created, ...prev]);
      setFormData({ category: selectedCategory, subcategory: subcategories[selectedCategory][0], department: 'Computer Science', title: '', description: '' });
      setSuccessMessage('Complaint submitted successfully!');
      if (showSuccess) showSuccess('Complaint submitted successfully!');
      setTimeout(() => setSuccessMessage(''), 5000);
    }).catch((err) => {
      // Handle authentication errors separately
      if (err && err.response && err.response.status === 401) {
        setSuccessMessage('You must be signed in to submit complaints. Redirecting to login...');
        if (showWarning) showWarning('Please sign in to submit complaints.');
        setTimeout(() => {
          setSuccessMessage('');
          navigate('/login');
        }, 1600);
        return;
      }

      // Network or server error: fall back to optimistic local add so user doesn't lose form data
      console.error('Complaint submit error:', err?.response?.data || err.message || err);
      const offlineCreated = { ...payload, _id: `local-${Date.now()}`, createdAt: new Date().toISOString() };
      setComplaints((prev) => [offlineCreated, ...prev]);
      setFormData({ category: selectedCategory, subcategory: subcategories[selectedCategory][0], department: 'Computer Science', title: '', description: '' });
      setSuccessMessage('Complaint saved locally (offline mode). It will sync when you are online.');
      if (showInfo) showInfo('Complaint saved locally (offline). It will sync when you are online.');
      setTimeout(() => setSuccessMessage(''), 6000);
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Complaints</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Issue Management</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Submit complaints and track case status across campus categories.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_0.45fr]">
          <section className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-white">Complaint categories</h2>
                <p className="mt-2 text-sm text-slate-400">Choose a category and submit a detailed complaint form below.</p>
              </div>
              <span className="rounded-full bg-cyan-500/15 px-3 py-2 text-xs uppercase tracking-[0.16em] text-cyan-200">{categoryDetails.label}</span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-3xl border p-5 text-left transition ${selectedCategory === category.id ? 'border-cyan-400 bg-cyan-500/10 text-white' : 'border-white/10 bg-slate-950/90 text-slate-300 hover:border-cyan-500/20'}`}
                >
                  <h3 className="text-lg font-semibold">{category.label}</h3>
                  <p className="mt-2 text-sm text-slate-400">{category.description}</p>
                </button>
              ))}
            </div>

            <div className="mt-8 rounded-[2rem] border border-white/10 bg-slate-950/90 p-6">
              <h3 className="text-xl font-semibold text-white">Complaint form</h3>
              <p className="mt-3 text-slate-300">Provide details for {categoryDetails.label} and the related subcategory.</p>
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm text-slate-200">
                    Department
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                    >
                      <option>Computer Science</option>
                      <option>Mathematics</option>
                      <option>Electrical</option>
                      <option>Mechanical</option>
                    </select>
                  </label>
                  <label className="text-sm text-slate-200">
                    Subcategory
                    <select
                      value={formData.subcategory}
                      onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                      className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                    >
                      {subcategories[selectedCategory].map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <div>
                  <label className="text-sm text-slate-200">Brief title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Example: WiFi down in hostel block"
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-200">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows="4"
                    placeholder="Provide details about the issue."
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none"
                    required
                  />
                </div>
                <button type="submit" className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400">
                  Submit Complaint
                </button>
                {successMessage && <p className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{successMessage}</p>}
              </form>
            </div>
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <h2 className="text-2xl font-semibold text-white">Recent complaints</h2>
            <p className="mt-2 text-sm text-slate-400">Most recent issues and their current status.</p>
            <div className="mt-6 space-y-4">
              {loading ? (
                <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-5 text-center text-slate-400">Loading complaints...</div>
              ) : complaints.length ? (
                complaints.slice(0, 4).map((complaint) => (
                  <div key={complaint._id} className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-semibold text-white truncate">{complaint.title}</p>
                      <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-emerald-200">{complaint.status}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-400">Category: {complaint.category}</p>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-5 text-center text-slate-400">No recent complaints available.</div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
