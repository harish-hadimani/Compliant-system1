import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const sampleMaterials = [
  { title: 'Lecture 8 Notes', course: 'Data Structures', type: 'Notes', dueDate: '2026-10-10', link: 'https://example.com/lecture-8', description: 'Heap and priority queues' },
  { title: 'Assignment 3', course: 'Operating Systems', type: 'Assignment', dueDate: '2026-10-14', link: 'https://example.com/os-assignment', description: 'Process scheduling simulation' },
  { title: 'Project Brief', course: 'Software Engineering', type: 'Project', dueDate: '2026-11-08', link: 'https://example.com/se-project', description: 'Team-based mobile app design' },
];

export default function LMSDashboard() {
  const [materials, setMaterials] = useState(sampleMaterials);
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getLMS().then((response) => {
      setMaterials(response.data);
    }).catch(() => {
      setMaterials(sampleMaterials);
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">LMS Dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Learning Management</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Access assignments, notes, and course materials in one place.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {materials.length ? (
            materials.map((item, index) => (
              <div key={`${item.title}-${index}`} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl transition hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-slate-400">{item.type}</p>
                    <h2 className="mt-3 text-xl font-semibold text-white">{item.title}</h2>
                  </div>
                  <span className="rounded-full bg-indigo-500/15 px-3 py-1 text-xs uppercase tracking-[0.16em] text-indigo-200">
                    {item.course}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-300">{item.description}</p>
                <div className="mt-6 flex items-center justify-between gap-4 text-sm text-slate-400">
                  <span>Due {new Date(item.dueDate).toLocaleDateString()}</span>
                  <a href={item.link} target="_blank" rel="noreferrer" className="font-semibold text-cyan-300 hover:text-cyan-200">Open</a>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">No LMS items available at the moment.</div>
          )}
        </div>
      </div>
    </div>
  );
}
