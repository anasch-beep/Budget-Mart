import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const {
    user,
    isAuthenticated,
    isAdmin,
    logout,
    sessionBudget,
    cartTotal,
    remainingBudget,
    budgetUsagePercent,
    budgetAlert,
    cart,
    wishlist,
    setIsBudgetModalOpen,
    currentPage,
    navigateTo,
    toast,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getProgressBg = () => {
    if (budgetUsagePercent > 100) return 'bg-red-600';
    if (budgetUsagePercent >= 90) return 'bg-rose-500';
    if (budgetUsagePercent >= 75) return 'bg-amber-500';
    if (budgetUsagePercent >= 50) return 'bg-yellow-500';
    return 'bg-[#2E7D32]';
  };

  return (
    <>
      {/* Top Value Banner */}
      <div className="bg-[#1b4e20] text-emerald-100 text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-semibold text-white">Budget-First Guardrail Engine Active</span>
            </span>
            <span>•</span>
            <span>Live MongoDB Sync Enabled</span>
          </div>
          <div className="flex items-center space-x-6 text-xs text-emerald-200">
            <span>📍 Standard 45-min delivery in Lahore</span>
            <button onClick={() => navigateTo('contact')} className="hover:text-white transition">
              24/7 Helpline: 042-111-BUDGET
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          {/* Logo */}
          <div
            onClick={() => navigateTo('home')}
            className="flex items-center space-x-2.5 cursor-pointer select-none shrink-0"
          >
            <div className="w-9 h-9 rounded-2xl bg-[#2E7D32] flex items-center justify-center text-white text-lg shadow-md shadow-emerald-800/20">
              🛒
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                Budget<span className="text-[#2E7D32]">Mart</span>
              </span>
              <p className="text-[9px] text-slate-400 font-semibold tracking-wider uppercase -mt-0.5">
                Shop Smart Stay in Budget
              </p>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center space-x-5 text-xs font-bold text-slate-600">
            <button
              onClick={() => navigateTo('home')}
              className={`hover:text-[#2E7D32] transition ${currentPage === 'home' ? 'text-[#2E7D32]' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => navigateTo('shop')}
              className={`hover:text-[#2E7D32] transition ${currentPage === 'shop' ? 'text-[#2E7D32]' : ''}`}
            >
              Shop Catalog
            </button>
            <button
              onClick={() => navigateTo('custom-request')}
              className={`hover:text-[#2E7D32] transition ${currentPage === 'custom-request' ? 'text-[#2E7D32]' : ''}`}
            >
              Custom Size
            </button>
            <button
              onClick={() => navigateTo('about')}
              className={`hover:text-[#2E7D32] transition ${currentPage === 'about' ? 'text-[#2E7D32]' : ''}`}
            >
              Philosophy
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className={`hover:text-[#2E7D32] transition ${currentPage === 'contact' ? 'text-[#2E7D32]' : ''}`}
            >
              Contact
            </button>
          </nav>

          {/* Right Functional Widgets */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Real-time Budget Chip */}
            <button
              onClick={() => setIsBudgetModalOpen(true)}
              className="flex items-center space-x-2 bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-200/80 px-2.5 py-1.5 rounded-2xl transition"
              title="Click to set or update your MongoDB session budget"
            >
              <div className="w-6 h-6 rounded-xl bg-[#2E7D32] text-white flex items-center justify-center text-[10px] font-bold">
                Rs
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-[8px] text-[#2E7D32] font-black uppercase tracking-wider">
                  Session Budget
                </p>
                <p className="text-xs font-black text-slate-900 leading-none">
                  {sessionBudget > 0 ? `Rs. ${sessionBudget.toLocaleString()}` : 'Set Limit'}
                </p>
              </div>
            </button>

            {/* Auth Links (Desktop) */}
            <div className="hidden md:flex items-center space-x-2 text-xs">
              {isAuthenticated ? (
                <>
                  {isAdmin && (
                    <button
                      onClick={() => navigateTo('admin')}
                      className={`px-3 py-1.5 rounded-xl font-black transition ${
                        currentPage === 'admin'
                          ? 'bg-slate-900 text-white'
                          : 'bg-purple-50 text-purple-800 border border-purple-200 hover:bg-purple-100'
                      }`}
                    >
                      Admin
                    </button>
                  )}
                  <button
                    onClick={() => navigateTo('profile')}
                    className={`px-3 py-1.5 rounded-xl font-bold transition ${
                      currentPage === 'profile'
                        ? 'bg-emerald-100 text-[#2E7D32]'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {user?.name?.split(' ')[0] || 'Profile'}
                  </button>
                  <button
                    onClick={logout}
                    className="px-2.5 py-1.5 rounded-xl font-bold text-slate-500 hover:text-red-600 hover:bg-red-50 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => navigateTo('login')}
                    className="px-3 py-1.5 rounded-xl font-bold text-slate-700 hover:bg-slate-100 transition"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => navigateTo('register')}
                    className="px-3 py-1.5 rounded-xl font-black text-[#2E7D32] border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>

            {/* Wishlist Counter */}
            <button
              onClick={() => navigateTo('shop')}
              className="relative p-1.5 rounded-xl text-slate-600 hover:bg-slate-100 transition hidden sm:block"
              title="Saved items"
            >
              <span className="text-lg">🤍</span>
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => navigateTo('cart')}
              className="relative flex items-center space-x-2 bg-[#2E7D32] hover:bg-[#256629] text-white px-3.5 py-2 rounded-2xl shadow-md shadow-emerald-900/15 active:scale-95 transition"
            >
              <div className="relative">
                <span className="text-sm">🛍️</span>
                {totalCartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-400 text-slate-950 text-[10px] font-black rounded-full h-4 w-4 flex items-center justify-center">
                    {totalCartItems}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-black hidden sm:block">
                Rs. {cartTotal.toLocaleString()}
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700 font-bold"
            >
              ☰
            </button>
          </div>
        </div>

        {/* REAL-TIME CONTINUOUS BUDGET STATUS BAR */}
        <div className="bg-slate-50 border-t border-slate-200/80 px-4 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="font-bold text-slate-700">
                Spent: <span className="text-[#2E7D32] font-black">Rs. {cartTotal.toLocaleString()}</span>
              </span>
              <span className="text-slate-300">|</span>
              <span className="font-medium text-slate-600">
                {sessionBudget > 0 ? (
                  <>
                    Remaining:{' '}
                    <b className={remainingBudget < 0 ? 'text-red-600 font-black' : 'text-slate-900'}>
                      Rs. {remainingBudget.toLocaleString()}
                    </b>
                  </>
                ) : (
                  <button
                    onClick={() => setIsBudgetModalOpen(true)}
                    className="text-[#2E7D32] font-bold hover:underline"
                  >
                    Set session budget to activate guardrails
                  </button>
                )}
              </span>
              {sessionBudget > 0 && budgetAlert?.status && budgetAlert.status !== 'WITHIN_LIMIT' && budgetAlert.status !== 'No_Budget_Set' && (
                <span
                  className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                    budgetAlert.status === 'EXCEEDED'
                      ? 'bg-red-100 text-red-700'
                      : budgetAlert.status === 'CRITICAL_WARNING'
                      ? 'bg-rose-100 text-rose-700'
                      : budgetAlert.status === 'WARNING_75'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {budgetAlert.status.replace(/_/g, ' ')}
                </span>
              )}
            </div>

            {sessionBudget > 0 && (
              <div className="flex items-center space-x-3 flex-1 max-w-xs md:max-w-md">
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 rounded-full ${getProgressBg()}`}
                    style={{ width: `${Math.min(budgetUsagePercent, 100)}%` }}
                  ></div>
                </div>
                <span className="font-black text-slate-700 min-w-[45px] text-right">
                  {Math.round(budgetUsagePercent)}%
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-3 text-sm">
            <button onClick={() => { navigateTo('home'); setMobileMenuOpen(false); }} className="block w-full text-left font-bold text-slate-700">Home</button>
            <button onClick={() => { navigateTo('shop'); setMobileMenuOpen(false); }} className="block w-full text-left font-bold text-slate-700">Shop Catalog</button>
            <button onClick={() => { navigateTo('custom-request'); setMobileMenuOpen(false); }} className="block w-full text-left font-bold text-slate-700">Custom Size Request</button>
            <button onClick={() => { navigateTo('about'); setMobileMenuOpen(false); }} className="block w-full text-left font-bold text-slate-700">Philosophy</button>
            <button onClick={() => { navigateTo('contact'); setMobileMenuOpen(false); }} className="block w-full text-left font-bold text-slate-700">Contact Us</button>
            <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
              {isAuthenticated ? (
                <>
                  <button onClick={() => { navigateTo('profile'); setMobileMenuOpen(false); }} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-800">Profile ({user?.name?.split(' ')[0]})</button>
                  {isAdmin && (
                    <button onClick={() => { navigateTo('admin'); setMobileMenuOpen(false); }} className="px-4 py-2 rounded-xl bg-purple-100 text-xs font-black text-purple-800">Admin Dashboard</button>
                  )}
                  <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="px-4 py-2 rounded-xl bg-red-50 text-xs font-bold text-red-700">Logout</button>
                </>
              ) : (
                <>
                  <button onClick={() => { navigateTo('login'); setMobileMenuOpen(false); }} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-800">Sign In</button>
                  <button onClick={() => { navigateTo('register'); setMobileMenuOpen(false); }} className="px-4 py-2 rounded-xl bg-[#2E7D32] text-xs font-black text-white">Sign Up</button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50">
          <div
            className={`px-4 py-3 rounded-2xl shadow-xl border text-xs font-bold ${
              toast.type === 'error'
                ? 'bg-red-600 text-white border-red-700'
                : toast.type === 'info'
                ? 'bg-slate-800 text-white border-slate-700'
                : 'bg-[#2E7D32] text-white border-emerald-700'
            }`}
          >
            {toast.message}
          </div>
        </div>
      )}
    </>
  );
}
