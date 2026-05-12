import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Login from './Login';
import ProfileDropdown from './ProfileDropdown';
import AdminDashboard from './AdminDashboard';
import StaffDashboard from './StaffDashboard';
import AcademicCalendar from './AcademicCalendar';
import TimeTable from './pages/TimeTable';
import Attendance from './pages/Attendance';
import LMSDashboard from './pages/LMSDashboard';
import Announcements from './pages/Announcements';
import Transport from './pages/Transport';
import InternalAssessment from './pages/InternalAssessment';
import Fees from './pages/Fees';
import Feedback from './pages/Feedback';
import NotificationsPage from './pages/NotificationsPage';
import Circular from './pages/Circular';
import Mentoring from './pages/Mentoring';
import HostelLeave from './pages/HostelLeave';
import Complaints from './pages/Complaints';
import NotificationToast from './components/NotificationToast';

const dashboardCards = [
  { title: 'Academic Calendar', subtitle: 'View semester dates', accent: 'from-cyan-500 to-blue-500', route: '/academic-calendar' },
  { title: 'Time Table', subtitle: 'Weekly schedule & classes', accent: 'from-violet-500 to-fuchsia-500', route: '/timetable' },
  { title: 'Attendance', subtitle: 'Track your presence', accent: 'from-emerald-400 to-teal-500', route: '/attendance' },
  { title: 'LMS Dashboard', subtitle: 'Course materials & assignments', accent: 'from-sky-400 to-indigo-500', route: '/lms-dashboard' },
  { title: 'Announcement', subtitle: 'Latest campus news', accent: 'from-rose-500 to-orange-500', route: '/announcement' },
  { title: 'Transport', subtitle: 'Bus routes & timings', accent: 'from-slate-400 to-slate-600', route: '/transport' },
  { title: 'Internal Assessment', subtitle: 'Grades and feedback', accent: 'from-lime-400 to-green-600', route: '/internal-assessment' },
  { title: 'Fees', subtitle: 'Fee status and receipts', accent: 'from-amber-400 to-orange-500', route: '/fees' },
  { title: 'Feedback', subtitle: 'Share your experience', accent: 'from-fuchsia-500 to-pink-500', route: '/feedback' },
  { title: 'Notifications', subtitle: 'Alerts & reminders', accent: 'from-cyan-300 to-sky-500', route: '/notifications' },
  { title: 'Circular', subtitle: 'Campus circulars', accent: 'from-slate-500 to-slate-700', route: '/circular' },
  { title: 'Mentoring', subtitle: 'Advisor sessions', accent: 'from-violet-400 to-purple-600', route: '/mentoring' },
  { title: 'Hostel Leave/Gate Pass', subtitle: 'Leave requests & passes', accent: 'from-cyan-600 to-blue-700', route: '/hostel-leave' },
  { title: 'Complaints', subtitle: 'Submit and monitor issues', accent: 'from-rose-600 to-red-700', route: '/complaints' },
];

const studentsStats = [
  { label: 'CGPA', value: '8.6', detail: 'Updated this week' },
  { label: 'Attendance', value: '92%', detail: 'Current semester' },
  { label: 'Credits', value: '128', detail: 'Completed' },
];

function getUserDisplayName(user) {
  if (!user) return 'User';
  if (user.name) return user.name;
  if (user.email) return user.email.split('@')[0];
  return 'User';
}

function getStoredUser() {
  if (typeof window === 'undefined') return null;

  try {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
}

function Dashboard({ user, onLogout }) {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigate = (route) => {
    if (route) {
      navigate(route);
      setIsProfileDropdownOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="relative overflow-visible rounded-[2rem] bg-slate-900/95 shadow-soft ring-1 ring-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(99,102,241,0.25),_transparent_35%)]" />
          <div className="relative grid gap-6 px-6 py-8 md:grid-cols-[1.8fr_1fr] lg:px-10 lg:py-10">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex rounded-full bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-300 backdrop-blur">
                Student Management System
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl">
                Welcome back, {getUserDisplayName(user)}
              </h1>
              <p className="mt-5 max-w-xl text-slate-300 sm:text-lg">
                Your personalized dashboard is ready. Explore academic tools, announcements, attendance data and campus updates in one place.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {studentsStats.map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-soft backdrop-blur transition hover:-translate-y-1 hover:bg-white/10">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-2 text-sm text-slate-400">{stat.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-start justify-end">
              <div className="relative w-full max-w-md rounded-[2rem] border border-white/10 bg-slate-950/90 p-6 shadow-soft backdrop-blur">
                <div className="absolute -right-5 top-5 flex items-center gap-4">
                  <ProfileDropdown
                    isOpen={isProfileDropdownOpen}
                    onClose={() => setIsProfileDropdownOpen(false)}
                    onToggle={() => setIsProfileDropdownOpen((prev) => !prev)}
                    user={user}
                    onLogout={onLogout}
                    onNavigate={handleNavigate}
                  />
                  <button
                    onClick={onLogout}
                    className="rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
                  >
                    Logout
                  </button>
                </div>
                <div className="pt-8">
                  <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Signed in as</p>
                  <h2 className="mt-4 text-2xl font-semibold text-white">{user.role}</h2>
                  <p className="mt-2 text-slate-400">{user.email}</p>
                  <div className="mt-6 space-y-4 text-sm text-slate-300">
                    <div className="rounded-3xl bg-slate-900/90 p-4">
                      <p className="font-medium text-slate-200">Profile status</p>
                      <p className="mt-1 text-slate-400">Active session</p>
                    </div>
                    {user.role === 'admin' && (
                      <button
                        onClick={() => handleNavigate('/admin')}
                        className="w-full rounded-2xl bg-gradient-to-r from-orange-600 to-red-600 px-4 py-3 font-semibold text-white transition hover:shadow-lg hover:shadow-orange-500/30"
                      >
                        Admin Panel
                      </button>
                    )}
                    {user.role === 'staff' && (
                      <button
                        onClick={() => handleNavigate('/staff')}
                        className="w-full rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-3 font-semibold text-white transition hover:shadow-lg hover:shadow-purple-500/30"
                      >
                        Staff Panel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_0.75fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-soft backdrop-blur">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Quick access</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Campus operations</h2>
              </div>
              <button className="rounded-2xl bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20">
                View all
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {dashboardCards.slice(0, 6).map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => handleNavigate(card.route)}
                  className="group w-full text-left rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-900/95"
                >
                  <div className={`inline-flex rounded-2xl bg-gradient-to-br ${card.accent} p-3 text-lg shadow-lg shadow-slate-900/20`}>
                    <span aria-hidden="true">•</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{card.subtitle}</p>
                </button>
              ))}
            </div>
          </div>

          <aside className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-soft backdrop-blur">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Student focus</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">Performance snapshot</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-400">Attendance trend</p>
                    <p className="mt-2 text-3xl font-semibold text-white">92% this semester</p>
                  </div>
                  <span className="rounded-2xl bg-emerald-500/15 px-3 py-1 text-sm text-emerald-300">Stable</span>
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-400">Next deadline</p>
                    <p className="mt-2 text-3xl font-semibold text-white">Fee payment due in 5 days</p>
                  </div>
                  <span className="rounded-2xl bg-amber-500/15 px-3 py-1 text-sm text-amber-300">Urgent</span>
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-soft backdrop-blur">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Dashboard</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Student services</h2>
            </div>
            <p className="max-w-lg text-sm text-slate-400 sm:text-right">
              Navigate between academic, attendance, hostel, and support portals with a single glance.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dashboardCards.map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => handleNavigate(card.route)}
                className="group w-full text-left rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-5 text-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className={`inline-flex rounded-2xl bg-gradient-to-br ${card.accent} p-3 text-xl shadow-lg shadow-slate-900/20`}>
                  <span aria-hidden="true">•</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{card.subtitle}</p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(() => getStoredUser());
  const persistedUser = getStoredUser();
  const activeUser = user || persistedUser;

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const requireLogin = (element) => {
    return activeUser ? element : <Navigate to="/login" replace />;
  };

  return (
    <Router>
      <NotificationToast />
      <Routes>
        <Route path="/login" element={activeUser ? <Navigate to="/" replace /> : <Login onLogin={setUser} />} />
        <Route path="/" element={requireLogin(<Dashboard user={activeUser} onLogout={handleLogout} />)} />
        <Route path="/academic-calendar" element={requireLogin(<AcademicCalendar />)} />
        <Route path="/timetable" element={requireLogin(<TimeTable />)} />
        <Route path="/attendance" element={requireLogin(<Attendance />)} />
        <Route path="/lms-dashboard" element={requireLogin(<LMSDashboard />)} />
        <Route path="/announcement" element={requireLogin(<Announcements />)} />
        <Route path="/transport" element={requireLogin(<Transport />)} />
        <Route path="/internal-assessment" element={requireLogin(<InternalAssessment />)} />
        <Route path="/fees" element={requireLogin(<Fees />)} />
        <Route path="/feedback" element={requireLogin(<Feedback />)} />
        <Route path="/notifications" element={requireLogin(<NotificationsPage />)} />
        <Route path="/circular" element={requireLogin(<Circular />)} />
        <Route path="/mentoring" element={requireLogin(<Mentoring />)} />
        <Route path="/hostel-leave" element={requireLogin(<HostelLeave />)} />
        <Route path="/complaints" element={requireLogin(<Complaints />)} />
        <Route path="/admin" element={requireLogin(<AdminDashboard user={activeUser} />)} />
        <Route path="/staff" element={requireLogin(<StaffDashboard user={activeUser} />)} />
        <Route path="/lms" element={<Navigate to="/lms-dashboard" replace />} />
        <Route path="/announcements" element={<Navigate to="/announcement" replace />} />
        <Route path="/circulars" element={<Navigate to="/circular" replace />} />
        <Route path="*" element={<Navigate to={activeUser ? '/' : '/login'} replace />} />
      </Routes>
    </Router>
  );
}

export default App;
