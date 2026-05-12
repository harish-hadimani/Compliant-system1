import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const sampleMentors = [
  { name: 'Dr. Priya Rao', department: 'Computer Science', email: 'priya.rao@college.edu', officeHours: 'Mon/Wed 10:00 AM - 12:00 PM', topics: ['Career planning', 'Project guidance'] },
  { name: 'Mr. Arun Patel', department: 'Mathematics', email: 'arun.patel@college.edu', officeHours: 'Tue/Thu 02:00 PM - 04:00 PM', topics: ['Course selection', 'Academic mentoring'] },
];

export default function Mentoring() {
  const [mentors, setMentors] = useState(sampleMentors);
  const [booked, setBooked] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getMentors().then((response) => setMentors(response.data)).catch(() => setMentors(sampleMentors));
  }, []);

  const handleBooking = (mentor) => {
    setBooked(`Session booked with ${mentor.name}`);
    setTimeout(() => setBooked(''), 4500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Mentoring</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Advisor Connections</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Find your academic mentor and schedule one-on-one sessions.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.7fr_0.3fr]">
          <section className="grid gap-6 lg:grid-cols-2">
            {mentors.length ? (
              mentors.map((mentor, index) => (
                <div key={`${mentor.name}-${index}`} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl transition hover:-translate-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-semibold text-white">{mentor.name}</h2>
                      <p className="mt-2 text-sm text-slate-400">{mentor.department}</p>
                    </div>
                    <span className="rounded-full bg-violet-500/15 px-3 py-2 text-xs uppercase tracking-[0.16em] text-violet-200">Mentor</span>
                  </div>
                  <div className="mt-5 text-slate-300">
                    <p className="text-sm">Office hours: {mentor.officeHours}</p>
                    <p className="mt-3 text-sm">Topics: {mentor.topics.join(', ')}</p>
                    <p className="mt-3 text-sm">Email: {mentor.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBooking(mentor)}
                    className="mt-6 rounded-3xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
                  >
                    Book Session
                  </button>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">No mentor records available yet.</div>
            )}
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Advisor booking</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                <p className="text-sm text-slate-400">Total mentors</p>
                <p className="mt-2 text-3xl font-semibold text-white">{mentors.length}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                <p className="text-sm text-slate-400">Next booking</p>
                <p className="mt-2 text-2xl font-semibold text-white">{booked || 'No session booked'}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
