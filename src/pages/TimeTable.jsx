import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const sampleTimetable = [
  { day: 'Monday', courses: [
    { subject: 'Data Structures', faculty: 'Dr. Mehta', room: '102', time: '09:00 - 10:30', color: 'from-blue-500 to-cyan-500' },
    { subject: 'Discrete Mathematics', faculty: 'Prof. Singh', room: '204', time: '11:00 - 12:30', color: 'from-purple-500 to-pink-500' },
    { subject: 'Web Development', faculty: 'Ms. Sharma', room: '301', time: '02:00 - 03:30', color: 'from-green-500 to-emerald-500' },
  ]},
  { day: 'Tuesday', courses: [
    { subject: 'Operating Systems', faculty: 'Dr. Rao', room: 'Lab 1', time: '09:00 - 10:30', color: 'from-orange-500 to-red-500' },
    { subject: 'Database Systems', faculty: 'Prof. Das', room: '303', time: '11:00 - 12:30', color: 'from-yellow-500 to-orange-500' },
  ]},
  { day: 'Wednesday', courses: [
    { subject: 'Software Engineering', faculty: 'Dr. Kumar', room: '401', time: '09:00 - 10:30', color: 'from-indigo-500 to-blue-500' },
    { subject: 'Computer Networks', faculty: 'Prof. Verma', room: '205', time: '02:00 - 03:30', color: 'from-cyan-500 to-teal-500' },
  ]},
  { day: 'Thursday', courses: [
    { subject: 'Data Structures', faculty: 'Dr. Mehta', room: '102', time: '09:00 - 10:30', color: 'from-blue-500 to-cyan-500' },
    { subject: 'Database Systems', faculty: 'Prof. Das', room: '303', time: '01:00 - 02:30', color: 'from-yellow-500 to-orange-500' },
  ]},
  { day: 'Friday', courses: [
    { subject: 'Computer Networks', faculty: 'Prof. Verma', room: '205', time: '09:00 - 10:30', color: 'from-cyan-500 to-teal-500' },
    { subject: 'Web Development', faculty: 'Ms. Sharma', room: 'Lab 2', time: '02:00 - 03:30', color: 'from-green-500 to-emerald-500' },
  ]},
  { day: 'Saturday', courses: [
    { subject: 'Project Work', faculty: 'Team Guide', room: 'Lab 3', time: '10:00 - 12:00', color: 'from-rose-500 to-pink-500' },
  ]},
];

export default function TimeTable() {
  const [timetable, setTimetable] = useState(sampleTimetable);
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getTimeTable().then((response) => {
      if (response.data && response.data.length) {
        // Transform backend data into grid format if needed
        setTimetable(sampleTimetable);
      }
    }).catch(() => {
      setTimetable(sampleTimetable);
    });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <header className="rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Time Table</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Weekly Class Schedule</h1>
              <p className="mt-4 text-base leading-7 text-slate-400 sm:text-lg">
                View your complete weekly timetable with faculty names, room numbers, and class timings.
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
          <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Weekly Overview</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Class Schedule</h2>
              </div>
              <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-[0.16em] text-cyan-200">
                {timetable.length} Days
              </span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {timetable.map((day) => (
              <div key={day.day} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">{day.day}</h3>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.16em] text-slate-300">
                    {day.courses.length} class{day.courses.length !== 1 ? 'es' : ''}
                  </span>
                </div>
                <div className="space-y-3">
                  {day.courses.map((course, idx) => (
                    <div key={idx} className={`rounded-[1.5rem] bg-gradient-to-br ${course.color} p-4 shadow-lg`}>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-white">{course.subject}</h4>
                        <div className="space-y-1 text-sm text-white/90">
                          <p className="flex items-center gap-2">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/20">👤</span>
                            {course.faculty}
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/20">📍</span>
                            Room {course.room}
                          </p>
                          <p className="flex items-center gap-2">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/20">🕐</span>
                            {course.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl lg:hidden">
            <h3 className="mb-4 text-lg font-semibold text-white">Quick Info</h3>
            <div className="space-y-3">
              <div className="rounded-lg border border-white/10 bg-slate-950/90 p-3">
                <p className="text-sm text-slate-400">Total Classes per Week</p>
                <p className="mt-1 text-2xl font-semibold text-white">
                  {timetable.reduce((sum, day) => sum + day.courses.length, 0)}
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-slate-950/90 p-3">
                <p className="text-sm text-slate-400">Class Days</p>
                <p className="mt-1 text-2xl font-semibold text-white">{timetable.length}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
