import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import api from '../utils/api';

export default function CustomRequestPage() {
  const [searchParams] = useSearchParams();
  const { isAuthenticated, showToast } = useStore();

  const initialProductId = searchParams.get('productId') || '';
  const initialProductTitle = searchParams.get('title') || '';

  const [title, setTitle] = useState(
    initialProductTitle ? `Custom Size: ${initialProductTitle}` : ''
  );
  const [productId, setProductId] = useState(initialProductId);
  const [description, setDescription] = useState('');
  const [measurementNotes, setMeasurementNotes] = useState('');
  const [imageURL, setImageURL] = useState('');
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState(null);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const res = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setImageURL(res.data?.imageURL || '');
      showToast('Reference image uploaded successfully!');
    } catch (err) {
      setImageURL('');
      setError(
        err?.response?.data?.message ||
          'Upload failed. Only JPEG, PNG, WebP, or GIF images up to 5 MB are allowed.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!description.trim()) {
      setError('Description is required.');
      return;
    }
    if (!imageURL.trim()) {
      setError('Please upload a reference image before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        title: title.trim() || 'Custom Measurement Request',
        description: description.trim(),
        imageURL: imageURL.trim(),
        measurementNotes: measurementNotes.trim(),
        ...(productId.trim() ? { productId: productId.trim() } : {}),
      };
      const res = await api.post('/custom-request', payload);
      setSubmittedRequest(res.data?.customRequest);
      showToast('Custom measurement request submitted!');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to submit custom request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRequest) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4">
        <div className="bg-white rounded-3xl border border-emerald-200 p-8 shadow-xl text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#2E7D32] flex items-center justify-center text-3xl mx-auto">
            📏
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
              Status: {submittedRequest.status}
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-3">Request Submitted!</h2>
            <p className="text-xs text-slate-500 mt-2">
              Request ID: <b className="font-mono">{submittedRequest._id}</b>
            </p>
          </div>
          <img
            src={submittedRequest.imageURL}
            alt="Uploaded reference"
            className="w-40 h-40 object-cover rounded-2xl mx-auto border border-slate-200"
          />
          <p className="text-xs text-slate-600">{submittedRequest.description}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            {isAuthenticated && (
              <Link
                to="/profile"
                className="flex-1 bg-[#2E7D32] text-white font-black py-3 rounded-2xl text-xs"
              >
                Track in Profile
              </Link>
            )}
            <button
              onClick={() => {
                setSubmittedRequest(null);
                setDescription('');
                setMeasurementNotes('');
                setImageURL('');
                setTitle('');
              }}
              className="flex-1 bg-slate-100 text-slate-800 font-bold py-3 rounded-2xl text-xs"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 pb-24 space-y-8">
      <div className="text-center space-y-2">
        <span className="text-xs font-black uppercase text-[#2E7D32] tracking-wider">
          Custom Measurement Management
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Submit a Custom Size Request
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          Upload a reference photo (handled securely via Multer) and share your exact measurements or packaging requirements for admin review.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xl space-y-5 text-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-bold text-slate-600 block mb-1">Request Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Custom Tailored Measurement / Bulk Pack"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#2E7D32]"
            />
          </div>
          <div>
            <label className="font-bold text-slate-600 block mb-1">
              Linked Product ID (optional)
            </label>
            <input
              type="text"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              placeholder="MongoDB Product ID"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#2E7D32] font-mono"
            />
          </div>
        </div>

        <div>
          <label className="font-bold text-slate-600 block mb-1">
            Description * <span className="text-red-500">(Required)</span>
          </label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe exact item requirements, fit preferences, quantity, or special instructions..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#2E7D32]"
          />
        </div>

        <div>
          <label className="font-bold text-slate-600 block mb-1">Measurement Notes</label>
          <input
            type="text"
            value={measurementNotes}
            onChange={(e) => setMeasurementNotes(e.target.value)}
            placeholder="e.g., Chest 38in, Waist 32in, Length 42in (or Custom 2.5 kg pack)"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#2E7D32]"
          />
        </div>

        {/* Multer Image Upload */}
        <div className="space-y-3">
          <label className="font-bold text-slate-600 block">
            Reference Image Upload * <span className="text-red-500">(Required, Max 5 MB)</span>
          </label>
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center bg-slate-50 hover:border-emerald-400 transition">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFileUpload}
              className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-black file:bg-[#2E7D32] file:text-white hover:file:bg-[#256629] cursor-pointer"
            />
            {uploading && (
              <p className="text-xs font-bold text-[#2E7D32] mt-3">Uploading image via Multer...</p>
            )}
            {imageURL && (
              <div className="mt-4 flex flex-col items-center space-y-2">
                <img
                  src={imageURL}
                  alt="Preview"
                  className="w-36 h-36 object-cover rounded-2xl border border-emerald-200 shadow-sm"
                />
                <span className="text-[11px] font-bold text-[#2E7D32] break-all">
                  Uploaded: {imageURL}
                </span>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 font-semibold rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting || uploading}
          className="w-full bg-[#2E7D32] hover:bg-[#256629] disabled:opacity-60 text-white font-black py-4 rounded-2xl text-xs uppercase tracking-wider shadow-lg transition"
        >
          {submitting ? 'Submitting Request...' : 'Submit Custom Size Request'}
        </button>
      </form>
    </div>
  );
}
