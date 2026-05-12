import { useState } from 'react';
import { complaintsAPI } from './api';
import { useNotification } from './hooks/useNotification';

const departments = [
  { id: 'academic', label: 'Academic' },
  { id: 'admin', label: 'Administration' },
  { id: 'support', label: 'Support Staff' },
  { id: 'maintenance', label: 'Maintenance' },
];

const staffByDepartment = {
  academic: [
    { id: 1, name: 'Dr. Rajesh Kumar', designation: 'Professor', photo: '👨‍🏫' },
    { id: 2, name: 'Prof. Neha Singh', designation: 'Associate Professor', photo: '👩‍🏫' },
    { id: 3, name: 'Dr. Amit Patel', designation: 'Assistant Professor', photo: '👨‍🏫' },
    { id: 4, name: 'Ms. Priya Sharma', designation: 'Lecturer', photo: '👩‍🏫' },
  ],
  admin: [
    { id: 5, name: 'Mr. Vikram Desai', designation: 'Principal', photo: '👨‍💼' },
    { id: 6, name: 'Ms. Anjali Verma', designation: 'Registrar', photo: '👩‍💼' },
    { id: 7, name: 'Mr. Suresh Kumar', designation: 'Office Manager', photo: '👨‍💼' },
    { id: 8, name: 'Mrs. Divya Nair', designation: 'Administrator', photo: '👩‍💼' },
  ],
  support: [
    { id: 9, name: 'Mr. Ravi Singh', designation: 'Security Head', photo: '👮' },
    { id: 10, name: 'Ms. Sunita Gupta', designation: 'Canteen Manager', photo: '👩‍🍳' },
    { id: 11, name: 'Mr. Mohan Lal', designation: 'Transport Coordinator', photo: '👨‍✈️' },
    { id: 12, name: 'Ms. Kavya Iyer', designation: 'Health Officer', photo: '👩‍⚕️' },
  ],
  maintenance: [
    { id: 13, name: 'Mr. Ashok Yadav', designation: 'Maintenance Head', photo: '🔧' },
    { id: 14, name: 'Mr. Ramesh Kumar', designation: 'Electrician', photo: '⚡' },
    { id: 15, name: 'Mr. Prakash Singh', designation: 'Plumber', photo: '🔨' },
    { id: 16, name: 'Mr. Arun Das', designation: 'Carpenter', photo: '🪚' },
  ],
};

function StaffComplaintForm({ onBack }) {
  const [department, setDepartment] = useState('academic');
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [complaint, setComplaint] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const { showSuccess: notifySuccess, showError } = useNotification();

  const staffList = staffByDepartment[department] || [];

  const validateForm = () => {
    const newErrors = {};
    if (!selectedStaff) newErrors.staff = 'Please select a staff member';
    if (!complaint.trim()) newErrors.complaint = 'Complaint description is required';
    if (complaint.trim().length < 10) newErrors.complaint = 'Complaint must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await complaintsAPI.createComplaint({
        title: `Staff Complaint - ${staffList.find((s) => s.id === selectedStaff)?.name}`,
        description: complaint,
        category: 'staff',
        priority: 'medium',
        location: `${departments.find((d) => d.id === department)?.label} - ${staffList.find((s) => s.id === selectedStaff)?.name}`,
      });
      localStorage.setItem('complaintUpdatedAt', Date.now().toString());
      notifySuccess('Staff complaint submitted successfully! ✅', 5000);
      setShowSuccess(true);
      setDepartment('academic');
      setSelectedStaff(null);
      setComplaint('');
      setErrors({});
    } catch (error) {
      const message = error.response?.data?.message || 'Submission failed ❌';
      console.error(error);
      setErrors({ submit: message });
      showError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header with Back Button */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="mb-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
          >
            <span>←</span>
            Back
          </button>
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-100">
              👨‍💼 Staff Complaint
            </h1>
            <p className="mt-3 text-slate-300">
              Report issues or concerns related to staff behavior or conduct
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-white/10 bg-slate-800/50 backdrop-blur-sm p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Department Dropdown */}
            <div>
              <label htmlFor="department" className="block text-sm font-medium text-slate-300 mb-2">
                Department
              </label>
              <select
                id="department"
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  setSelectedStaff(null);
                }}
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-3 text-white focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-colors appearance-none cursor-pointer"
              >
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Staff Cards Grid */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-4">
                Select Staff Member
              </label>
              {errors.staff && (
                <p className="mb-3 text-sm text-red-400">{errors.staff}</p>
              )}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {staffList.map((staff) => (
                  <button
                    key={staff.id}
                    type="button"
                    onClick={() => setSelectedStaff(staff.id)}
                    className={`rounded-2xl border-2 p-6 text-center transition-all ${
                      selectedStaff === staff.id
                        ? 'border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/20'
                        : 'border-slate-600 bg-slate-700/50 hover:border-slate-500 hover:bg-slate-700'
                    }`}
                  >
                    <div className="mb-4 text-5xl">{staff.photo}</div>
                    <h3 className="font-semibold text-white">{staff.name}</h3>
                    <p className="mt-2 text-sm text-slate-400">{staff.designation}</p>
                    {selectedStaff === staff.id && (
                      <div className="mt-3 inline-flex rounded-full bg-amber-500/20 px-3 py-1 text-xs font-medium text-amber-300">
                        ✓ Selected
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Complaint Description */}
            <div>
              <label htmlFor="complaint" className="block text-sm font-medium text-slate-300 mb-2">
                Complaint Description
              </label>
              <textarea
                id="complaint"
                rows="6"
                value={complaint}
                onChange={(e) => setComplaint(e.target.value)}
                placeholder="Describe the issue or concern in detail (be specific about the incident, date, time, and impact)..."
                className={`w-full rounded-lg border bg-slate-700/50 px-4 py-3 text-white placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-colors resize-none ${
                  errors.complaint ? 'border-red-500' : 'border-slate-600'
                }`}
              />
              {errors.complaint && (
                <p className="mt-1 text-sm text-red-400">{errors.complaint}</p>
              )}
              <p className="mt-1 text-xs text-slate-400">
                {complaint.length}/1000 characters
              </p>
            </div>

            {/* Important Notice */}
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4">
              <p className="text-sm text-amber-200">
                <span className="font-medium">⚠️ Important:</span> Please ensure your complaint is factual and specific. Provide details about the incident including date, time, and individuals involved. False complaints may result in disciplinary action.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 px-4 py-3 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed hover:from-amber-700 hover:to-orange-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Submitting...
                </span>
              ) : (
                'Submit Complaint'
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-slate-800 p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-300">
            {/* Close Button */}
            <button
              onClick={() => setShowSuccess(false)}
              className="absolute right-4 top-4 text-2xl text-slate-400 transition hover:text-slate-300"
            >
              ✕
            </button>

            {/* Success Content */}
            <div className="text-center">
              <div className="mb-4 inline-flex text-6xl animate-bounce">✓</div>
              <h2 className="text-2xl font-semibold text-white">Complaint Submitted!</h2>
              <p className="mt-2 text-slate-300">
                Your staff complaint has been successfully submitted to the administration.
              </p>

              {/* Ticket ID */}
              <div className="mt-6 rounded-lg bg-slate-900/50 p-4">
                <p className="text-xs uppercase tracking-widest text-slate-400">Ticket ID</p>
                <p className="mt-1 font-mono text-lg font-semibold text-amber-400">
                  #STF-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </p>
              </div>

              {/* Details */}
              <div className="mt-6 space-y-2 text-sm text-slate-300">
                <p>👤 Staff: {staffList.find((s) => s.id === selectedStaff)?.name}</p>
                <p>💼 Department: {departments.find((d) => d.id === department)?.label}</p>
                <p>⏱️ Status: Under Review</p>
              </div>

              {/* Confidentiality Notice */}
              <div className="mt-6 rounded-lg bg-slate-900/50 p-3">
                <p className="text-xs text-slate-400">
                  Your complaint will be handled with confidentiality. The administration will investigate and take appropriate action.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3">
                <button
                  onClick={() => setShowSuccess(false)}
                  className="rounded-lg bg-amber-600 px-4 py-2 text-white font-medium transition hover:bg-amber-700"
                >
                  Close
                </button>
                <button
                  onClick={onBack}
                  className="rounded-lg bg-white/10 px-4 py-2 text-white font-medium transition hover:bg-white/20"
                >
                  Back to Complaints
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StaffComplaintForm;
