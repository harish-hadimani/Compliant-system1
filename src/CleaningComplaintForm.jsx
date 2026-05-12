import { useState } from 'react';
import { complaintsAPI } from './api';
import { useNotification } from './hooks/useNotification';

const locations = [
  { id: 'college', label: 'College' },
  { id: 'hostel', label: 'Hostel' },
];

const specificLocations = [
  { id: 'classroom', label: 'Classroom', icon: '📚' },
  { id: 'washroom', label: 'Washroom', icon: '🚻' },
  { id: 'corridor', label: 'Corridor', icon: '🚪' },
  { id: 'hostel-room', label: 'Hostel Room', icon: '🛏️' },
  { id: 'campus-area', label: 'Campus Area', icon: '🌳' },
];

function CleaningComplaintForm({ onBack }) {
  const [location, setLocation] = useState('college');
  const [specificLocation, setSpecificLocation] = useState('classroom');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const { showSuccess, showError } = useNotification();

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
    if (!description.trim()) newErrors.description = 'Description is required';
    if (description.trim().length < 10) newErrors.description = 'Description must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        title: `Cleaning Complaint - ${specificLocations.find((s) => s.id === specificLocation)?.label}`,
        description,
        category: 'cleaning',
        priority: 'medium',
        location: `${locations.find((l) => l.id === location)?.label} - ${specificLocations.find((s) => s.id === specificLocation)?.label}`,
      };

      if (images.length > 0) {
        const formData = new FormData();
        Object.entries(payload).forEach(([key, value]) => formData.append(key, value));
        images.forEach((file) => formData.append('images', file));
        await complaintsAPI.createComplaint(formData);
      } else {
        await complaintsAPI.createComplaint(payload);
      }

      showSuccess('Cleaning complaint submitted successfully! ✅', 5000);
      setIsSuccessOpen(true);
      setLocation('college');
      setSpecificLocation('classroom');
      setDescription('');
      setImages([]);
      setImagePreviews([]);
      setErrors({});
    } catch (error) {
      const message = error.response?.data?.message || 'Submission failed ❌';
      setErrors({ submit: message });
      showError(message);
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
              🧹 Cleaning Complaint
            </h1>
            <p className="mt-3 text-slate-300">
              Report cleanliness and maintenance issues in college and hostel areas
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-white/10 bg-slate-800/50 backdrop-blur-sm p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Location Type Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">
                Location Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {locations.map((loc) => (
                  <label
                    key={loc.id}
                    className={`relative cursor-pointer rounded-lg border p-4 text-center transition-all ${
                      location === loc.id
                        ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300'
                        : 'border-slate-600 bg-slate-700/50 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="location"
                      value={loc.id}
                      checked={location === loc.id}
                      onChange={(e) => setLocation(e.target.value)}
                      className="sr-only"
                    />
                    <span className="text-sm font-medium">{loc.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Specific Location Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">
                Specific Location
              </label>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {specificLocations.map((loc) => (
                  <label
                    key={loc.id}
                    className={`relative cursor-pointer rounded-lg border p-4 text-center transition-all ${
                      specificLocation === loc.id
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300'
                        : 'border-slate-600 bg-slate-700/50 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name="specific-location"
                      value={loc.id}
                      checked={specificLocation === loc.id}
                      onChange={(e) => setSpecificLocation(e.target.value)}
                      className="sr-only"
                    />
                    <div className="text-2xl mb-1">{loc.icon}</div>
                    <span className="text-sm font-medium block">{loc.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Description Textarea */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">
                Complaint Description
              </label>
              <textarea
                id="description"
                rows="5"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the cleanliness issue in detail (e.g., dirt, debris, maintenance problems)..."
                className={`w-full rounded-lg border bg-slate-700/50 px-4 py-3 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors resize-none ${
                  errors.description ? 'border-red-500' : 'border-slate-600'
                }`}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-400">{errors.description}</p>
              )}
              <p className="mt-1 text-xs text-slate-400">
                {description.length}/500 characters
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
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-3 text-white file:mr-4 file:rounded-full file:border-0 file:bg-indigo-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed hover:from-emerald-700 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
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

          {/* Additional Info */}
          <div className="mt-8 rounded-lg border border-white/10 bg-slate-900/50 p-4">
            <p className="text-sm text-slate-300">
              <span className="font-medium">📋 Note:</span> Your cleaning complaint will be reviewed and addressed within 24-48 hours. You'll receive updates via email.
            </p>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {isSuccessOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-slate-800 p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-300">
            {/* Close Button */}
            <button
              onClick={() => setIsSuccessOpen(false)}
              className="absolute right-4 top-4 text-2xl text-slate-400 transition hover:text-slate-300"
            >
              ✕
            </button>

            {/* Success Content */}
            <div className="text-center">
              <div className="mb-4 inline-flex text-6xl animate-bounce">✓</div>
              <h2 className="text-2xl font-semibold text-white">Complaint Submitted!</h2>
              <p className="mt-2 text-slate-300">
                Your cleaning complaint has been successfully submitted.
              </p>

              {/* Ticket ID */}
              <div className="mt-6 rounded-lg bg-slate-900/50 p-4">
                <p className="text-xs uppercase tracking-widest text-slate-400">Ticket ID</p>
                <p className="mt-1 font-mono text-lg font-semibold text-emerald-400">
                  #CLN-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </p>
              </div>

              {/* Details */}
              <div className="mt-6 space-y-2 text-sm text-slate-300">
                <p>📍 Location: {location === 'college' ? 'College' : 'Hostel'}</p>
                <p>🏢 Area: {specificLocations.find((l) => l.id === specificLocation)?.label}</p>
                <p>⏱️ Expected Response: Within 24-48 hours</p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3">
                <button
                  onClick={() => setIsSuccessOpen(false)}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-white font-medium transition hover:bg-emerald-700"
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

export default CleaningComplaintForm;
