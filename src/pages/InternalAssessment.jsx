import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const sampleAssessments = [
  { title: 'Quiz 2', course: 'Data Structures', type: 'Quiz', dueDate: '2026-10-12', totalMarks: 20, obtainedMarks: 18, status: 'Completed' },
  { title: 'Midterm Exam', course: 'Operating Systems', type: 'Exam', dueDate: '2026-10-20', totalMarks: 100, obtainedMarks: 0, status: 'Pending' },
];

export default function InternalAssessment() {
  const [assessments, setAssessments] = useState(sampleAssessments);
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getAssessments().then((response) => setAssessments(response.data)).catch(() => setAssessments(sampleAssessments));
  }, []);

  const averageScore = useMemo(() => {
    if (!assessments.length) return 0;
    const totalPercent = assessments.reduce((total, item) => {
      if (!item.totalMarks) return total;
      return total + (item.obtainedMarks / item.totalMarks) * 100;
    }, 0);
    return Math.round(totalPercent / assessments.length);
  }, [assessments]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Internal Assessment</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Grades & Progress</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Review upcoming assessments and completed results in one view.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.75fr_0.35fr]">
          <section className="space-y-6">
            {assessments.length ? (
              assessments.map((item, index) => {
                const percentage = item.totalMarks ? Math.round((item.obtainedMarks / item.totalMarks) * 100) : 0;
                return (
                  <div key={`${item.title}-${index}`} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl transition hover:-translate-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h2 className="text-2xl font-semibold text-white">{item.title}</h2>
                        <p className="mt-2 text-sm text-slate-400">{item.course} • {item.type}</p>
                      </div>
                      <span className={`rounded-full px-3 py-2 text-xs uppercase tracking-[0.16em] ${item.status === 'Completed' ? 'bg-emerald-500/15 text-emerald-200' : 'bg-amber-500/15 text-amber-200'}`}>
                        {item.status}
                      </span>
                    </div>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 text-slate-300">
                      <div>
                        <p className="text-sm">Due date</p>
                        <p className="mt-2 text-white">{new Date(item.dueDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm">Marks</p>
                        <p className="mt-2 text-white">{item.obtainedMarks}/{item.totalMarks}</p>
                      </div>
                    </div>
                    <div className="mt-6 flex items-center justify-between gap-4">
                      <p className="text-sm text-slate-400">Performance</p>
                      <p className="text-sm font-semibold text-white">{percentage}%</p>
                    </div>
                    <div className="mt-2 overflow-hidden rounded-full bg-slate-800">
                      <div className="h-3 rounded-full bg-cyan-500" style={{ width: `${percentage}%` }} />
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">No assessment records found.</div>
            )}
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Performance summary</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                <p className="text-sm text-slate-400">Average score</p>
                <p className="mt-2 text-3xl font-semibold text-white">{averageScore}%</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                <p className="text-sm text-slate-400">Pending assessments</p>
                <p className="mt-2 text-3xl font-semibold text-white">{assessments.filter((item) => item.status !== 'Completed').length}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
