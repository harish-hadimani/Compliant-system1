import { useNavigate } from 'react-router-dom';

const semesterInfo = {
  startDate: 'August 26, 2026',
  endDate: 'December 18, 2026',
};

const holidays = [
  { date: 'September 5', name: 'Teacher’s Day' },
  { date: 'October 12', name: 'Diwali Break' },
  { date: 'November 21', name: 'Founders’ Day' },
  { date: 'December 3', name: 'Winter Leave' },
];

const examSchedule = [
  { subject: 'Data Structures', date: 'November 10', time: '09:00 AM' },
  { subject: 'Operating Systems', date: 'November 13', time: '01:00 PM' },
  { subject: 'Database Systems', date: 'November 16', time: '09:00 AM' },
  { subject: 'Software Engineering', date: 'November 19', time: '01:00 PM' },
];

const upcomingEvents = [
  { title: 'Orientation Week', date: 'August 24 - August 28', detail: 'Welcome sessions, campus tour, and department introductions.' },
  { title: 'Career Fair', date: 'September 18', detail: 'Meet recruiters and explore internship opportunities.' },
  { title: 'Hackathon', date: 'October 9', detail: '24-hour innovation sprint with team submissions.' },
  { title: 'Cultural Night', date: 'November 2', detail: 'Student performances, music, and club showcases.' },
];

const timelineCards = [
  { title: 'Semester Start', value: semesterInfo.startDate, detail: 'Classes begin and orientation activities open.' },
  { title: 'Semester End', value: semesterInfo.endDate, detail: 'Final classes close before semester break.' },
  { title: 'Holiday Count', value: `${holidays.length}`, detail: 'Planned breaks and campus holidays.' },
  { title: 'Exam Blocks', value: `${examSchedule.length}`, detail: 'Scheduled exam sessions this semester.' },
];

export default function AcademicCalendar() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <header className="rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Academic Calendar</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Semester Planner</h1>
              <p className="mt-4 text-base leading-7 text-slate-400 sm:text-lg">
                View semester dates, holidays, exam schedules, and upcoming events in one responsive dark dashboard.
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

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {timelineCards.map((card) => (
            <div key={card.title} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-5 shadow-xl">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{card.title}</p>
              <p className="mt-3 text-2xl font-semibold text-white">{card.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">{card.detail}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 shadow-xl">
                <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Semester Start</p>
                <p className="mt-4 text-3xl font-semibold text-white">{semesterInfo.startDate}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">First day of classes and orientation week.</p>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 shadow-xl">
                <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Semester End</p>
                <p className="mt-4 text-3xl font-semibold text-white">{semesterInfo.endDate}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">Last day of classes before semester break.</p>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Holidays</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">Planned Breaks</h2>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                    {holidays.length} holidays
                  </span>
                </div>
                <div className="mt-6 space-y-3">
                  {holidays.map((holiday) => (
                    <div key={holiday.date} className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                      <p className="text-sm text-slate-400">{holiday.date}</p>
                      <p className="mt-1 text-lg font-medium text-white">{holiday.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Upcoming Events</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">Campus Highlights</h2>
                  </div>
                  <span className="rounded-full bg-sky-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                    Stay ahead
                  </span>
                </div>
                <div className="mt-6 space-y-3">
                  {upcomingEvents.map((event) => (
                    <div key={event.title} className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                      <p className="text-sm text-slate-400">{event.date}</p>
                      <p className="mt-1 text-lg font-medium text-white">{event.title}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{event.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Exam Schedule</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Final Exam Week</h2>
                </div>
                <p className="text-sm leading-6 text-slate-400">Review the full schedule and prepare each subject.</p>
              </div>
              <div className="mt-6 overflow-hidden rounded-[1.8rem] border border-white/10 bg-slate-950/90">
                <table className="min-w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-900/90 text-slate-400">
                    <tr>
                      <th className="px-5 py-4">Subject</th>
                      <th className="px-5 py-4">Date</th>
                      <th className="px-5 py-4">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {examSchedule.map((exam, index) => (
                      <tr key={exam.subject} className={index % 2 === 0 ? 'bg-slate-950/0' : 'bg-slate-900/50'}>
                        <td className="px-5 py-4 font-medium text-white">{exam.subject}</td>
                        <td className="px-5 py-4">{exam.date}</td>
                        <td className="px-5 py-4">{exam.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 shadow-xl">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Calendar Snapshot</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Semester Timeline</h2>
              <div className="mt-6 space-y-4">
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">Session Progress</p>
                      <p className="mt-2 text-3xl font-semibold text-white">68%</p>
                    </div>
                    <div className="text-right text-sm text-slate-400">October 2026</div>
                  </div>
                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full w-2/3 rounded-full bg-cyan-500" />
                  </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Next important date</p>
                    <span className="rounded-full bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-rose-300">
                      {holidays[1].date}
                    </span>
                  </div>
                  <p className="mt-4 text-xl font-semibold text-white">{holidays[1].name}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Plan ahead and coordinate study sessions around the break.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Academic Notes</p>
              <div className="mt-5 space-y-4">
                <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                  <p className="text-sm text-slate-400">Registration Deadline</p>
                  <p className="mt-2 text-lg font-medium text-white">August 20, 2026</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                  <p className="text-sm text-slate-400">Midterm Week Starts</p>
                  <p className="mt-2 text-lg font-medium text-white">October 14, 2026</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                  <p className="text-sm text-slate-400">Project Submission</p>
                  <p className="mt-2 text-lg font-medium text-white">November 8, 2026</p>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
