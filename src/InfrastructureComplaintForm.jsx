import { useState } from 'react';
import { complaintsAPI } from './api';
import { useNotification } from './hooks/useNotification';

const complaintTypes = [
  { id: 'fan', label: 'Fan' },
  { id: 'water', label: 'Water' },
  { id: 'electricity', label: 'Electricity' },
  { id: 'wifi', label: 'WiFi' },
  { id: 'projector', label: 'Projector' },
  { id: 'furniture', label: 'Furniture' },
];

const locations = [
  { id: 'college', label: 'College' },
  { id: 'hostel', label: 'Hostel' },
];

function InfrastructureComplaintForm({ onBack }) {
  const [location, setLocation] = useState('college');
  const [complaintType, setComplaintType] = useState('fan');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const { showSuccess: notifySuccess, showError } = useNotification();

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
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
      await complaintsAPI.createComplaint({
        title: `Infrastructure Complaint - ${complaintTypes.find((t) => t.id === complaintType)?.label}`,
        description,
        category: 'infrastructure',
        priority: 'medium',
        location: `${locations.find((l) => l.id === location)?.label} - ${complaintTypes.find((t) => t.id === complaintType)?.label}`,
      });
      localStorage.setItem('complaintUpdatedAt', Date.now().toString());
      notifySuccess('Infrastructure complaint submitted successfully! ✅', 5000);
      setShowSuccess(true);
      setLocation('college');
      setComplaintType('fan');
      setDescription('');
      setImage(null);
      setImagePreview(null);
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
              🏗️ Infrastructure Complaint
            </h1>
            <p className="mt-3 text-slate-300">
              Report facility and equipment issues to help us maintain campus infrastructure
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-white/10 bg-slate-800/50 backdrop-blur-sm p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Location Selection */}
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

            {/* Complaint Type Dropdown */}
            <div>
              <label htmlFor="complaint-type" className="block text-sm font-medium text-slate-300 mb-2">
                Complaint Type
              </label>
              <select
                id="complaint-type"
                value={complaintType}
                onChange={(e) => setComplaintType(e.target.value)}
                className="w-full rounded-lg border border-slate-600 bg-slate-700/50 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors appearance-none cursor-pointer"
              >
                {complaintTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.label}
                  </option>
                ))}
              </select>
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
                placeholder="Describe the issue in detail (e.g., location, when it started, what's happening)..."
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
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Upload Image (Optional)
              </label>
              <div className="rounded-lg border-2 border-dashed border-slate-600 bg-slate-900/30 p-6 transition hover:border-slate-500">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />
                {imagePreview ? (
                  <div className="space-y-3">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="max-h-48 rounded-lg object-cover w-full"
                    />
                    <div className="flex gap-2">
                      <label
                        htmlFor="image-upload"
                        className="flex-1 cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-indigo-700"
                      >
                        Change Image
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setImage(null);
                          setImagePreview(null);
                        }}
                        className="flex-1 rounded-lg bg-red-600/20 px-4 py-2 text-center text-sm font-medium text-red-400 transition hover:bg-red-600/30"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label
                    htmlFor="image-upload"
                    className="flex flex-col items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="text-3xl">📸</span>
                    <span className="text-sm font-medium text-slate-300">
                      Click to upload or drag and drop
                    </span>
                    <span className="text-xs text-slate-400">
                      PNG, JPG, GIF up to 5MB
                    </span>
                  </label>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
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

          {/* Additional Info */}
          <div className="mt-8 rounded-lg border border-white/10 bg-slate-900/50 p-4">
            <p className="text-sm text-slate-300">
              <span className="font-medium">📋 Note:</span> Your complaint will be reviewed within 24 hours. You'll receive updates via email.
            </p>
          </div>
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
                Your infrastructure complaint has been successfully submitted.
              </p>

              {/* Ticket ID */}
              <div className="mt-6 rounded-lg bg-slate-900/50 p-4">
                <p className="text-xs uppercase tracking-widest text-slate-400">Ticket ID</p>
                <p className="mt-1 font-mono text-lg font-semibold text-indigo-400">
                  #INF-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </p>
              </div>

              {/* Details */}
              <div className="mt-6 space-y-2 text-sm text-slate-300">
                <p>📍 Location: {location === 'college' ? 'College' : 'Hostel'}</p>
                <p>🔧 Issue Type: {complaintTypes.find((t) => t.id === complaintType)?.label}</p>
                <p>⏱️ Expected Response: Within 24 hours</p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3">
                <button
                  onClick={() => setShowSuccess(false)}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-white font-medium transition hover:bg-indigo-700"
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

export default InfrastructureComplaintForm;
