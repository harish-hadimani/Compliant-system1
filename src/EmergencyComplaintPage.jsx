import { useState } from 'react';

const emergencyOptions = [
  { id: 'medical', label: 'Medical Emergency', icon: '🩺' },
  { id: 'safety', label: 'Safety Issue', icon: '🚨' },
];

function EmergencyComplaintPage({ onBack }) {
  const [selectedOption, setSelectedOption] = useState('medical');
  const [message, setMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!message.trim()) newErrors.message = 'Emergency message is required';
    if (message.trim().length < 15) newErrors.message = 'Message should be at least 15 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setShowSuccess(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-950 via-slate-950 to-slate-900 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
          >
            ← Back
          </button>
          <div className="space-y-3 text-center sm:text-left">
            <div className="inline-flex items-center gap-3 rounded-full bg-red-600/20 px-4 py-2 text-sm font-semibold text-red-100">
              <span className="text-lg">🚨</span>
              Emergency Incident Report
            </div>
            <div>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Emergency Alert
              </h1>
              <p className="mt-2 text-slate-300 sm:text-lg">
                Report a medical or safety emergency immediately. Use the contact buttons for urgent support.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-red-500/20 bg-red-900/70 p-8 shadow-soft shadow-red-900/30 backdrop-blur-sm">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.3em] text-red-300">Emergency Type</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {emergencyOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedOption(option.id)}
                    className={`rounded-3xl border px-5 py-4 text-left transition ${
                      selectedOption === option.id
                        ? 'border-red-400 bg-red-500/15 text-white shadow-lg shadow-red-500/20'
                        : 'border-red-500/20 bg-slate-950/70 text-slate-200 hover:border-red-400 hover:bg-red-500/10'
                    }`}
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-red-500/15 text-2xl">
                      {option.icon}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">{option.label}</h3>
                    <p className="mt-2 text-sm text-slate-300">
                      {option.id === 'medical'
                        ? 'Report a health-related emergency like injury or illness.'
                        : 'Report a threat to personal safety or campus security.'}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="emergency-message" className="block text-sm font-medium text-slate-100 mb-2">
                  Emergency Message
                </label>
                <textarea
                  id="emergency-message"
                  rows="6"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the emergency with location, severity, and any immediate support needed..."
                  className={`w-full rounded-3xl border px-4 py-4 text-white placeholder-slate-400 bg-slate-950/80 border-red-500/40 focus:border-red-400 focus:outline-none focus:ring-2 focus:ring-red-500/30 transition-colors resize-none ${
                    errors.message ? 'border-red-400' : 'border-red-500/40'
                  }`}
                />
                {errors.message && <p className="mt-2 text-sm text-red-300">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full rounded-3xl bg-gradient-to-r from-red-600 to-rose-500 px-5 py-4 text-lg font-semibold text-white transition hover:from-red-700 hover:to-rose-600"
              >
                Send Emergency Alert
              </button>
            </form>
          </div>

          <aside className="rounded-[2rem] border border-red-500/20 bg-slate-950/80 p-8 shadow-soft shadow-red-900/20 backdrop-blur-sm">
            <div className="mb-6 rounded-3xl bg-red-500/10 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-red-200">Emergency Contacts</p>
              <div className="mt-6 space-y-4">
                {[
                  { label: 'Call Hospital', number: '108' },
                  { label: 'Call Warden', number: '+91 98765 43210' },
                  { label: 'Call Security', number: '+91 91234 56789' },
                ].map((contact) => (
                  <a
                    key={contact.label}
                    href={`tel:${contact.number.replace(/\s+/g, '')}`}
                    className="flex items-center justify-between rounded-3xl border border-red-500/10 bg-slate-900/90 px-5 py-4 text-left transition hover:border-red-400/40 hover:bg-red-500/10"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{contact.label}</p>
                      <p className="mt-1 text-sm text-slate-400">{contact.number}</p>
                    </div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-red-600 text-white">📞</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-red-500/10 bg-slate-900/80 p-6">
              <h2 className="text-xl font-semibold text-white">Emergency Alert Tips</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
                <li>• Stay calm and provide your exact location.</li>
                <li>• Mention whether anyone is injured or in danger.</li>
                <li>• Use contact buttons for immediate support.</li>
                <li>• Stay on the line if you are calling security.</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* Success popup */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6">
          <div className="w-full max-w-xl rounded-[2rem] border border-red-500/20 bg-slate-950 p-8 shadow-2xl shadow-red-900/40">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-red-400">Alert Sent</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">Emergency alert sent successfully</h2>
                <p className="mt-3 text-slate-300">
                  Your message has been dispatched to the emergency response team. Help is on the way.
                </p>
              </div>
              <button
                onClick={() => setShowSuccess(false)}
                className="text-2xl text-slate-400 transition hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-8 rounded-3xl bg-red-500/10 p-6">
              <p className="text-sm text-slate-200">Emergency type</p>
              <p className="mt-2 text-xl font-semibold text-white">
                {emergencyOptions.find((option) => option.id === selectedOption)?.label}
              </p>
              <p className="mt-4 text-slate-300">Your alert has been sent with the provided message. Please wait for responders to arrive.</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setShowSuccess(false)}
                className="rounded-3xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Close
              </button>
              <button
                onClick={onBack}
                className="rounded-3xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Back to Complaints
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmergencyComplaintPage;
