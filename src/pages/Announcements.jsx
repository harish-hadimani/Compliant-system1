import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const sampleAnnouncements = [
  { title: 'Cultural Fest Registration', summary: 'Register for the upcoming cultural festival by Oct 7.', category: 'Events', publishedAt: '2026-09-28', documentLink: '', isImportant: true },
  { title: 'Library Hours', summary: 'New library hours apply during exam week.', category: 'Campus', publishedAt: '2026-10-01', documentLink: '', isImportant: false },
];

export default function Announcements() {
  const [announcements, setAnnouncements] = useState(sampleAnnouncements);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getAnnouncements().then((response) => setAnnouncements(response.data)).catch(() => setAnnouncements(sampleAnnouncements));
  }, []);

  const filteredAnnouncements = announcements.filter((item) => {
    const query = searchTerm.trim().toLowerCase();
    return (
      item.title.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      (item.category || '').toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Announcements</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Campus News</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Latest campus announcements and event updates for students.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Search</p>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search announcements..."
              className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 sm:w-80"
            />
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-sm text-slate-300">
            <p className="font-semibold text-white">Total announcements</p>
            <p className="mt-2 text-3xl font-semibold text-cyan-300">{announcements.length}</p>
          </div>
        </div>

        <div className="space-y-4">
          {filteredAnnouncements.length ? (
            filteredAnnouncements.map((item, index) => (
              <div key={`${item.title}-${index}`} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl transition hover:-translate-y-1">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
                    <p className="mt-2 text-sm text-slate-400">{new Date(item.publishedAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.category && <span className="rounded-full bg-sky-500/15 px-3 py-2 text-xs uppercase tracking-[0.16em] text-sky-200">{item.category}</span>}
                    <span className="rounded-full bg-amber-500/15 px-3 py-2 text-xs uppercase tracking-[0.16em] text-amber-200">{item.isImportant ? 'Important' : 'Update'}</span>
                  </div>
                </div>
                <p className="mt-4 text-slate-300">{item.summary}</p>
                {item.documentLink ? (
                  <a href={item.documentLink} className="mt-4 inline-block text-cyan-300 hover:text-cyan-200">View document</a>
                ) : (
                  <div className="mt-4 inline-block rounded-full bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.16em] text-slate-400">No document attached</div>
                )}
              </div>
            ))
          ) : (
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">No announcements match your search.</div>
          )}
        </div>
      </div>
    </div>
  );
}
