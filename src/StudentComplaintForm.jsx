import { useState, useEffect } from 'react';
import { complaintsAPI } from './api';
import { useNotification } from './hooks/useNotification';

const departments = [
  { id: 'cse', label: 'Computer Science' },
  { id: 'ece', label: 'Electronics & Communication' },
  { id: 'me', label: 'Mechanical Engineering' },
  { id: 'ce', label: 'Civil Engineering' },
  { id: 'ee', label: 'Electrical Engineering' },
];

const years = [
  { id: '1', label: '1st Year' },
  { id: '2', label: '2nd Year' },
  { id: '3', label: '3rd Year' },
  { id: '4', label: '4th Year' },
];

const sections = [
  { id: 'a', label: 'Section A' },
  { id: 'b', label: 'Section B' },
  { id: 'c', label: 'Section C' },
];

function StudentComplaintForm({ onBack }) {
  const { showSuccess, showError } = useNotification();
  const [formData, setFormData] = useState({
    department: 'cse',
    year: '1',
    section: 'a',
    name: '',
    complaint: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  useEffect(() => {
    if (!successOpen) return undefined;

    const timer = window.setTimeout(() => {
      setSuccessOpen(false);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [successOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    const invalidFile = files.find((file) => !allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024);

    if (invalidFile) {
      setErrors((prev) => ({
        ...prev,
        image: 'Images must be JPEG, PNG, WEBP, or GIF and under 5MB each.',
      }));
      setImages([]);
      setImagePreviews([]);
      return;
    }

    setErrors((prev) => ({ ...prev, image: '' }));
    setImages(files);

    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(file);
          })
      )
    ).then((previews) => setImagePreviews(previews));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Student name is required';
    if (formData.name.trim().length < 3) newErrors.name = 'Name must be at least 3 characters';
    if (!formData.complaint.trim()) newErrors.complaint = 'Complaint description is required';
    if (formData.complaint.trim().length < 10) newErrors.complaint = 'Complaint must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    console.log('Starting complaint submission');
    try {
      console.log('Calling complaintsAPI.createComplaint');
      const payload = {
        title: `Student Complaint - ${formData.name}`,
        description: formData.complaint,
        category: 'student',
        priority: 'medium',
        location: `${formData.department} - ${formData.year} - ${formData.section}`,
      };

      const requestBody = images.length > 0 ? new FormData() : payload;
      if (images.length > 0) {
        Object.entries(payload).forEach(([key, value]) => requestBody.append(key, value));
        images.forEach((file) => requestBody.append('images', file));
      }

      const response = await complaintsAPI.createComplaint(requestBody);
      console.log('Complaint created successfully:', response);
      localStorage.setItem('complaintUpdatedAt', Date.now().toString());
      showSuccess('Complaint submitted successfully! ✅', 5000);
      setSuccessOpen(true);
      console.log('Success notification and modal triggered');
      setFormData({
        department: 'cse',
        year: '1',
        section: 'a',
        name: '',
        complaint: '',
      });
      setImages([]);
      setImagePreviews([]);
      setErrors({});
    } catch (error) {
      console.error('Error submitting complaint:', error);
      showError(error.response?.data?.message || 'Submission failed ❌');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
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
              👥 Student Complaint
            </h1>
            <p className="mt-3 text-slate-300">
              Report issues or concerns related to student conduct or behavior
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-white/10 bg-slate-800/50 backdrop-blur-sm p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Dropdowns Grid */}
            <div className="grid gap-4 sm:grid-cols-3">
              {/* Department Dropdown */}
              <div>
                <label htmlFor="department" className="block text-sm font-medium text-slate-300 mb-2">
                  Department
                </label>
                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-3 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors appearance-none cursor-pointer"
                >
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Year Dropdown */}
              <div>
                <label htmlFor="year" className="block text-sm font-medium text-slate-300 mb-2">
                  Year
                </label>
                <select
                  id="year"
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-3 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors appearance-none cursor-pointer"
                >
                  {years.map((yr) => (
                    <option key={yr.id} value={yr.id}>
                      {yr.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Section Dropdown */}
              <div>
                <label htmlFor="section" className="block text-sm font-medium text-slate-300 mb-2">
                  Section
                </label>
                <select
                  id="section"
                  name="section"
                  value={formData.section}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-3 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors appearance-none cursor-pointer"
                >
                  {sections.map((sec) => (
                    <option key={sec.id} value={sec.id}>
                      {sec.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Student Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                Student Name (Concerned Student)
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter the full name of the student involved"
                className={`w-full rounded-lg border bg-slate-700/50 px-4 py-3 text-white placeholder-slate-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors ${
                  errors.name ? 'border-red-500' : 'border-slate-600'
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-400">{errors.name}</p>
              )}
            </div>

            {/* Complaint Description */}
            <div>
              <label htmlFor="complaint" className="block text-sm font-medium text-slate-300 mb-2">
                Complaint Description
              </label>
              <textarea
                id="complaint"
                name="complaint"
                rows="6"
                value={formData.complaint}
                onChange={handleInputChange}
                placeholder="Describe the issue in detail (what happened, when it happened, who witnessed it, and how it affected you)..."
                className={`w-full rounded-lg border bg-slate-700/50 px-4 py-3 text-white placeholder-slate-400 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors resize-none ${
                  errors.complaint ? 'border-red-500' : 'border-slate-600'
                }`}
              />
              {errors.complaint && (
                <p className="mt-1 text-sm text-red-400">{errors.complaint}</p>
              )}
              <p className="mt-1 text-xs text-slate-400">
                {formData.complaint.length}/1000 characters
              </p>
            </div>

            {/* Image Upload */}
            <div>
              <label htmlFor="images" className="block text-sm font-medium text-slate-300 mb-2">
                Upload Images (optional)
              </label>
              <input
                id="images"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                multiple
                onChange={handleImageChange}
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-3 text-white file:mr-4 file:rounded-full file:border-0 file:bg-purple-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
              />
              {errors.image && (
                <p className="mt-2 text-sm text-red-400">{errors.image}</p>
              )}
              {imagePreviews.length > 0 && (
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {imagePreviews.map((preview, index) => (
                    <img
                      key={index}
                      src={preview}
                      alt={`attachment-${index}`}
                      className="h-28 w-full rounded-2xl object-cover border border-white/10"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Important Notice */}
            <div className="rounded-lg border border-purple-500/20 bg-purple-500/10 p-4">
              <p className="text-sm text-purple-200">
                <span className="font-medium">⚠️ Important:</span> Please provide factual information about the student's conduct. Ensure you include specific details such as date, time, location, and any witnesses. False complaints may result in disciplinary action.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-3 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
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
            {errors.submit && (
              <p className="mt-2 text-sm text-red-400">{errors.submit}</p>
            )}
          </form>
        </div>
      </div>

      {successOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-slate-900 p-6 shadow-2xl border border-white/10">
            <div className="mb-4 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-3xl text-emerald-300">
                ✅
              </div>
              <h2 className="text-2xl font-semibold text-white">Complaint Submitted!</h2>
              <p className="mt-2 text-sm text-slate-400">
                Your student complaint has been successfully submitted.
              </p>
            </div>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                <p className="font-medium text-slate-100">Ticket Confirmation</p>
                <p className="mt-2 text-slate-400">Your complaint is now in review and will be handled by the administration.</p>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setSuccessOpen(false)}
                className="flex-1 rounded-2xl border border-white/10 bg-slate-800 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSuccessOpen(false);
                  onBack();
                }}
                className="flex-1 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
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

export default StudentComplaintForm;
