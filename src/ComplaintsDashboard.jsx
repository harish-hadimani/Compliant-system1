import { useState } from 'react';
import InfrastructureComplaintForm from './InfrastructureComplaintForm';
import CleaningComplaintForm from './CleaningComplaintForm';
import StaffComplaintForm from './StaffComplaintForm';
import StudentComplaintForm from './StudentComplaintForm';
import EmergencyComplaintPage from './EmergencyComplaintPage';

const complaintCategories = [
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    subtitle: 'Building, facilities, equipment issues',
    icon: '🏗️',
    color: 'from-blue-500 to-cyan-500',
    count: 12,
  },
  {
    id: 'cleaning',
    title: 'Cleaning',
    subtitle: 'Cleanliness and maintenance concerns',
    icon: '🧹',
    color: 'from-emerald-500 to-teal-500',
    count: 8,
  },
  {
    id: 'staff',
    title: 'Staff',
    subtitle: 'Issues related to staff behavior',
    icon: '👨‍💼',
    color: 'from-amber-500 to-orange-500',
    count: 5,
  },
  {
    id: 'students',
    title: 'Students',
    subtitle: 'Issues related to student conduct',
    icon: '👥',
    color: 'from-purple-500 to-pink-500',
    count: 15,
  },
  {
    id: 'emergency',
    title: 'Emergency',
    subtitle: 'Urgent and critical issues',
    icon: '🚨',
    color: 'from-red-500 to-rose-600',
    count: 3,
  },
];

function ComplaintsDashboard({ onBack }) {
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Show infrastructure form when infrastructure category is selected
  if (selectedCategory?.id === 'infrastructure') {
    return (
      <InfrastructureComplaintForm
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  // Show cleaning form when cleaning category is selected
  if (selectedCategory?.id === 'cleaning') {
    return (
      <CleaningComplaintForm
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  // Show staff form when staff category is selected
  if (selectedCategory?.id === 'staff') {
    return (
      <StaffComplaintForm
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  // Show student form when students category is selected
  if (selectedCategory?.id === 'students') {
    return (
      <StudentComplaintForm
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  // Show emergency page when emergency category is selected
  if (selectedCategory?.id === 'emergency') {
    return (
      <EmergencyComplaintPage
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header with Back Button */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <button
              onClick={onBack}
              className="mb-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
            >
              <span>←</span>
              Back to Dashboard
            </button>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl">
              Complaint Management
            </h1>
            <p className="mt-3 text-slate-300 sm:text-lg">
              Submit and track complaints across various categories
            </p>
          </div>
        </div>

        {/* Complaint Categories Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {complaintCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category)}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-left shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-2xl"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 transition-opacity duration-300 group-hover:opacity-10`} />

              {/* Content */}
              <div className="relative z-10">
                <div className="mb-4 inline-flex items-center justify-center rounded-2xl bg-white/5 p-4 text-4xl">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{category.subtitle}</p>

                {/* Complaint Count Badge */}
                <div className="mt-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                  {category.count} complaints
                </div>
              </div>

              {/* Hover Arrow */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                →
              </div>
            </button>
          ))}
        </div>

        {/* Selected Category Details */}
        {selectedCategory && (
          <div className="mt-12 rounded-2xl border border-white/10 bg-slate-800/50 backdrop-blur-sm p-8">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="mb-4 inline-flex text-5xl">{selectedCategory.icon}</div>
                <h2 className="text-3xl font-semibold text-white">{selectedCategory.title} Complaints</h2>
                <p className="mt-2 text-slate-400">{selectedCategory.subtitle}</p>
              </div>
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-2xl text-slate-400 transition hover:text-slate-300"
              >
                ✕
              </button>
            </div>

            {/* Complaint Form */}
            <div className="mt-8 rounded-xl bg-slate-900/50 p-6">
              <form className="space-y-6">
                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder={`Describe your ${selectedCategory.title.toLowerCase()} complaint`}
                    className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Description
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Provide detailed information about your complaint..."
                    className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                {/* Priority */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Priority Level
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Low', 'Medium', 'High'].map((level) => (
                      <label
                        key={level}
                        className="cursor-pointer rounded-lg border border-slate-600 bg-slate-700/50 p-3 text-center text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:bg-slate-700"
                      >
                        <input type="radio" name="priority" value={level} className="sr-only" />
                        <span>{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 text-white font-medium transition hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  Submit Complaint
                </button>
              </form>
            </div>

            {/* Recent Complaints List */}
            <div className="mt-8">
              <h3 className="mb-4 text-lg font-semibold text-white">Recent {selectedCategory.title} Complaints</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-700/30 p-4 transition hover:bg-slate-700/50"
                  >
                    <div>
                      <p className="font-medium text-white">Complaint #{i}001</p>
                      <p className="text-sm text-slate-400">Submitted 3 days ago</p>
                    </div>
                    <span className="inline-flex rounded-full bg-yellow-500/10 px-3 py-1 text-sm font-medium text-yellow-300">
                      In Progress
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ComplaintsDashboard;
