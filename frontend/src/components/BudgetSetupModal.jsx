import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';

export default function BudgetSetupModal() {
  const { sessionBudget, alertThreshold, setSessionBudget, isBudgetModalOpen, setIsBudgetModalOpen } = useStore();
  const [amount, setAmount] = useState(sessionBudget > 0 ? sessionBudget.toString() : '5000');
  const [threshold, setThreshold] = useState(String(alertThreshold || 75));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isBudgetModalOpen) {
      setAmount(sessionBudget > 0 ? sessionBudget.toString() : '5000');
      setThreshold(String(alertThreshold || 75));
      setError('');
    }
  }, [isBudgetModalOpen, sessionBudget, alertThreshold]);

  if (!isBudgetModalOpen) return null;

  const presets = [2000, 5000, 10000, 25000];

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    const val = parseFloat(amount);
    if (!Number.isFinite(val) || val <= 0) {
      setError('Please enter a valid budget amount greater than 0.');
      return;
    }
    setSaving(true);
    try {
      await setSessionBudget(val, Number(threshold) || 75);
      setIsBudgetModalOpen(false);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Failed to save budget.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100">
        <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#2E7D32] flex items-center justify-center text-2xl mb-4">
          🎯
        </div>
        <h3 className="text-xl font-black text-slate-900">Set Shopping Budget</h3>
        <p className="text-xs text-slate-500 mt-1 mb-6 leading-relaxed">
          Your budget limit is saved live to MongoDB and enforced in real time with alerts at 50%, 75%, and 90%, plus hard-cap blocking.
        </p>

        {/* Quick Presets */}
        <div className="mb-4">
          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
            Quick Presets
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setAmount(p.toString())}
                className={`py-2 rounded-xl text-xs font-bold transition border ${
                  amount === p.toString()
                    ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Rs. {p.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Custom Amount (PKR)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-slate-400 font-bold text-sm">Rs.</span>
              <input
                type="number"
                min="1"
                step="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-slate-900 font-bold text-sm focus:outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-emerald-200 transition"
                placeholder="5000"
                autoFocus
                required
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Custom Alert Threshold (%)
            </label>
            <select
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-2.5 px-4 text-slate-800 font-bold text-xs focus:outline-none focus:border-[#2E7D32]"
            >
              <option value="50">50% Notice</option>
              <option value="75">75% Warning (Recommended)</option>
              <option value="90">90% Critical Warning</option>
            </select>
          </div>

          {error && (
            <div className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </div>
          )}

          <div className="flex space-x-3 pt-2">
            <button
              type="button"
              onClick={() => setIsBudgetModalOpen(false)}
              className="flex-1 py-3 rounded-2xl font-bold text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 rounded-2xl font-black text-xs text-white bg-[#2E7D32] hover:bg-[#256629] disabled:opacity-60 shadow-lg shadow-emerald-800/20 transition"
            >
              {saving ? 'Saving...' : 'Save Budget'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
