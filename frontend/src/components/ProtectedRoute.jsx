import React from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export function ProtectedRoute({ children }) {
  const { isAuthenticated, authLoading } = useStore();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="max-w-md mx-auto py-24 text-center text-xs font-bold text-slate-500">
        Checking session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname + location.search }} replace />;
  }

  return children;
}

export function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin, authLoading } = useStore();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="max-w-md mx-auto py-24 text-center text-xs font-bold text-slate-500">
        Verifying administrator access...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto py-24 px-4 text-center">
        <div className="bg-white rounded-3xl border border-red-200 p-8 shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center text-2xl mx-auto">
            ⛔
          </div>
          <h2 className="text-xl font-black text-slate-900">Access Denied (403)</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Administrator privileges are required to view the Admin Dashboard.
          </p>
          <Link
            to="/"
            className="inline-block bg-[#2E7D32] text-white font-black text-xs px-6 py-3 rounded-2xl"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return children;
}
