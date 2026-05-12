import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const sampleAttendance = [
  {
    subject: 'Data Structures',
    faculty: 'Dr. Mehta',
    totalClasses: 25,
    presentClasses: 24,
    percentage: 96,
    color: 'from-emerald-500 to-cyan-500',
    lastAttended: '2026-10-06'
  },
  {
    subject: 'Operating Systems',
    faculty: 'Dr. Rao',
    totalClasses: 23,
    presentClasses: 20,
    percentage: 87,
    color: 'from-yellow-500 to-orange-500',
    lastAttended: '2026-10-05'
  },
  {
    subject: 'Database Systems',
    faculty: 'Prof. Das',
    totalClasses: 24,
    presentClasses: 23,
    percentage: 96,
    color: 'from-blue-500 to-indigo-500',
    lastAttended: '2026-10-06'
  },
  {
    subject: 'Web Development',
    faculty: 'Ms. Sharma',
    totalClasses: 22,
    presentClasses: 19,
    percentage: 86,
    color: 'from-pink-500 to-rose-500',
    lastAttended: '2026-10-04'
  },
  {
    subject: 'Computer Networks',
    faculty: 'Prof. Verma',
    totalClasses: 20,
    presentClasses: 19,
    percentage: 95,
    color: 'from-purple-500 to-violet-500',
    lastAttended: '2026-10-06'
  }
];

export default function Attendance() {
  const [attendance, setAttendance] = useState(sampleAttendance);
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getAttendance().then((response) => {
      if (response.data && response.data.length) {
        setAttendance(response.data);
      }
    }).catch(() => {
      setAttendance(sampleAttendance);
    });
  }, []);

  const overallStats = useMemo(() => {
    const totalClasses = attendance.reduce((sum, item) => sum + item.totalClasses, 0);
    const totalPresent = attendance.reduce((sum, item) => sum + item.presentClasses, 0);
    const overallPercentage = totalClasses > 0 ? Math.round((totalPresent / totalClasses) * 100) : 0;
    const absentClasses = totalClasses - totalPresent;
    return { totalClasses, totalPresent, overallPercentage, absentClasses };
  }, [attendance]);

  const getPercentageColor = (percentage) => {
    if (percentage >= 90) return 'text-emerald-400';
    if (percentage >= 75) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getProgressBarColor = (percentage) => {
    if (percentage >= 90) return 'bg-emerald-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <header className="rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Attendance</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Attendance Tracker</h1>
              <p className="mt-4 text-base leading-7 text-slate-400 sm:text-lg">
                Track your subject-wise attendance, present classes, and maintain minimum attendance requirements.
              </p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center justify-center rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
            >
              Back to Dashboard
            </button>
          </div>
        </header>

        <section className="mt-8 space-y-6">
          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 p-6 shadow-xl backdrop-blur">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Overall Attendance</p>
                  <p className={`mt-3 text-4xl font-bold ${getPercentageColor(overallStats.overallPercentage)}`}>
                    {overallStats.overallPercentage}%
                  </p>
                </div>
                <span className="text-3xl">📊</span>
              </div>
              <p className="mt-4 text-xs text-slate-400">
                {overallStats.totalPresent} present out of {overallStats.totalClasses} total classes
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-emerald-500/10 to-green-500/10 p-6 shadow-xl backdrop-blur">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Classes Present</p>
                  <p className="mt-3 text-4xl font-bold text-emerald-400">{overallStats.totalPresent}</p>
                </div>
                <span className="text-3xl">✓</span>
              </div>
              <p className="mt-4 text-xs text-slate-400">
                {Math.round((overallStats.totalPresent / overallStats.totalClasses) * 100)}% attendance rate
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-red-500/10 to-rose-500/10 p-6 shadow-xl backdrop-blur">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Classes Absent</p>
                  <p className="mt-3 text-4xl font-bold text-red-400">{overallStats.absentClasses}</p>
                </div>
                <span className="text-3xl">✗</span>
              </div>
              <p className="mt-4 text-xs text-slate-400">
                {Math.round((overallStats.absentClasses / overallStats.totalClasses) * 100)}% absence rate
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 p-6 shadow-xl backdrop-blur">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Subjects</p>
                  <p className="mt-3 text-4xl font-bold text-cyan-400">{attendance.length}</p>
                </div>
                <span className="text-3xl">📚</span>
              </div>
              <p className="mt-4 text-xs text-slate-400">
                Active courses this semester
              </p>
            </div>
          </div>

          {/* Subject-wise Attendance Table */}
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Subject Wise</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Attendance Breakdown</h2>
              </div>
              <span className="inline-flex rounded-full bg-slate-800 px-4 py-2 text-xs uppercase tracking-[0.16em] text-slate-300">
                {attendance.length} Subjects
              </span>
            </div>

            <div className="space-y-4">
              {attendance.length ? (
                attendance.map((subject, idx) => (
                  <div key={idx} className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 p-5 transition hover:border-white/20">
                    <div className="grid gap-4 md:grid-cols-12">
                      {/* Subject Info */}
                      <div className="md:col-span-4">
                        <h3 className="font-semibold text-white">{subject.subject}</h3>
                        <p className="mt-1 text-sm text-slate-400">Faculty: {subject.faculty}</p>
                        <p className="text-xs text-slate-500">Last attended: {new Date(subject.lastAttended).toLocaleDateString()}</p>
                      </div>

                      {/* Class Stats */}
                      <div className="md:col-span-2 flex items-center gap-6">
                        <div>
                          <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Present</p>
                          <p className="mt-1 text-xl font-bold text-emerald-400">{subject.presentClasses}</p>
                        </div>
                        <div className="text-slate-500">/</div>
                        <div>
                          <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Total</p>
                          <p className="mt-1 text-xl font-bold text-slate-300">{subject.totalClasses}</p>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="md:col-span-4 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Attendance</p>
                          <span className={`text-sm font-semibold ${getPercentageColor(subject.percentage)}`}>
                            {subject.percentage}%
                          </span>
                        </div>
                        <div className="overflow-hidden rounded-full bg-slate-800">
                          <div
                            className={`h-2 rounded-full transition-all ${getProgressBarColor(subject.percentage)}`}
                            style={{ width: `${subject.percentage}%` }}
                          />
                        </div>
                        <p className="text-xs text-slate-400">
                          {subject.percentage >= 75 ? '✓ Meets requirement' : '⚠ Below 75%'}
                        </p>
                      </div>

                      {/* Status Badge */}
                      <div className="md:col-span-2 flex items-center justify-end">
                        {subject.percentage >= 90 && (
                          <span className="inline-flex rounded-full bg-emerald-500/20 px-3 py-2 text-xs font-semibold text-emerald-200">
                            Excellent
                          </span>
                        )}
                        {subject.percentage >= 75 && subject.percentage < 90 && (
                          <span className="inline-flex rounded-full bg-yellow-500/20 px-3 py-2 text-xs font-semibold text-yellow-200">
                            Good
                          </span>
                        )}
                        {subject.percentage < 75 && (
                          <span className="inline-flex rounded-full bg-red-500/20 px-3 py-2 text-xs font-semibold text-red-200">
                            At Risk
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/90 p-8 text-center text-slate-500">
                  No attendance records available
                </div>
              )}
            </div>
          </div>

          {/* Mobile Summary */}
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl lg:hidden">
            <h3 className="mb-4 text-lg font-semibold text-white">Quick Summary</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-white/10 bg-slate-950/90 p-3">
                <p className="text-xs text-slate-400">Average Attendance</p>
                <p className={`mt-2 text-2xl font-bold ${getPercentageColor(overallStats.overallPercentage)}`}>
                  {overallStats.overallPercentage}%
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-slate-950/90 p-3">
                <p className="text-xs text-slate-400">Attendance Status</p>
                <p className="mt-2 text-lg font-bold text-slate-100">
                  {overallStats.overallPercentage >= 75 ? '✓ On Track' : '⚠ Alert'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
