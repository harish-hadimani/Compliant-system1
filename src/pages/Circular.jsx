import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const sampleCirculars = [
  { title: 'Exam Conduct Guidelines', summary: 'Read the updated rules and reporting details for the upcoming exams.', publishedAt: '2026-10-05', documentLink: 'https://example.com/exam-guidelines.pdf' },
  { title: 'Hostel Safety Audit', summary: 'Safety inspection will take place in the hostel block from Oct 12-14.', publishedAt: '2026-10-01', documentLink: 'https://example.com/hostel-audit.pdf' },
];

export default function Circular() {
  const [circulars, setCirculars] = useState(sampleCirculars);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getCirculars().then((response) => setCirculars(response.data)).catch(() => setCirculars(sampleCirculars));
  }, []);

  const filteredCirculars = circulars.filter((item) => {
    const query = searchTerm.trim().toLowerCase();
    return item.title.toLowerCase().includes(query) || item.summary.toLowerCase().includes(query);
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Circulars</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Campus Circulars</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Review official campus circulars and policy updates.</p>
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
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Search Circulars</p>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title or summary"
              className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 sm:w-80"
            />
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-4 text-sm text-slate-300">
            <p className="font-semibold text-white">Available circulars</p>
            <p className="mt-2 text-3xl font-semibold text-cyan-300">{circulars.length}</p>
          </div>
        </div>

        <div className="space-y-4">
          {filteredCirculars.length ? (
            filteredCirculars.map((item, index) => (
              <div key={`${item.title}-${index}`} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl transition hover:-translate-y-1">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
                    <p className="mt-2 text-sm text-slate-400">Published on {new Date(item.publishedAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={item.documentLink || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-cyan-500/15 px-4 py-2 text-xs uppercase tracking-[0.16em] text-cyan-200 transition hover:bg-cyan-500/25"
                    >
                      Download
                    </a>
                    <span className="rounded-full bg-slate-800 px-3 py-2 text-xs uppercase tracking-[0.16em] text-slate-300">PDF</span>
                  </div>
                </div>
                <p className="mt-4 text-slate-300">{item.summary}</p>
              </div>
            ))
          ) : (
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">No circulars match your search.</div>
          )}
        </div>
      </div>
    </div>
  );
}
