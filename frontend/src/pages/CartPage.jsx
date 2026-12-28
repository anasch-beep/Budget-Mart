import React from 'react';
import { useStore } from '../context/StoreContext';

export default function CartPage() {
  const {
    isAuthenticated,
    cart,
    cartTotal,
    cartLoading,
    sessionBudget,
    remainingBudget,
    budgetUsagePercent,
    budgetAlert,
    updateQuantity,
    removeFromCart,
    clearCart,
    addToCart,
    setIsBudgetModalOpen,
    navigateTo,
  } = useStore();

  const isOverBudget = sessionBudget > 0 && remainingBudget < 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 pb-24 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Your Grocery Cart & Budget Audit
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {isAuthenticated
              ? 'Synced live with MongoDB and protected by real-time expenditure guardrails.'
              : 'Shopping as guest — sign in to persist your cart and complete PayPal checkout.'}
          </p>
        </div>
        <button
          onClick={() => setIsBudgetModalOpen(true)}
          className="text-xs font-black text-[#2E7D32] bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl hover:bg-emerald-100 transition"
        >
          {sessionBudget > 0 ? `Edit Budget (Rs. ${sessionBudget.toLocaleString()})` : 'Set Session Budget'}
        </button>
      </div>

      {cartLoading ? (
        <div className="text-center py-20 text-xs font-bold text-slate-400">
          Syncing cart with MongoDB...
        </div>
      ) : cart.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-slate-200">
          <span className="text-5xl">🛒</span>
          <h3 className="text-base font-bold text-slate-800 mt-4">Your grocery basket is empty</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Explore our verified catalog while tracking your{' '}
            {sessionBudget > 0 ? `Rs. ${sessionBudget.toLocaleString()}` : 'custom'} session budget.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="mt-6 bg-[#2E7D32] text-white font-black px-6 py-2.5 rounded-2xl text-xs"
          >
            Explore Catalog →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cart Items List */}
          <div className="lg:col-span-7 space-y-4">
            {cart.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-contain bg-white border border-slate-100 p-1 shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-900 text-xs leading-snug truncate">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#2E7D32] font-black">
                      Rs. {Number(item.price).toLocaleString()} each
                    </p>
                    {item.unit && <p className="text-[10px] text-slate-400">{item.unit}</p>}
                  </div>
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
                    <button
                      onClick={() => updateQuantity(item._id, -1)}
                      className="w-6 h-6 rounded-lg bg-white text-slate-800 font-bold text-xs"
                    >
                      -
                    </button>
                    <span className="px-2.5 text-xs font-black">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._id, 1)}
                      className="w-6 h-6 rounded-lg bg-[#2E7D32] text-white font-bold text-xs"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs font-black text-slate-900 min-w-[72px] text-right">
                    Rs. {(Number(item.price) * Number(item.quantity)).toLocaleString()}
                  </span>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    className="text-slate-400 hover:text-red-500 text-sm px-1"
                    title="Remove item"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={() => navigateTo('shop')}
                className="text-xs font-bold text-[#2E7D32] hover:underline"
              >
                ← Continue Shopping
              </button>
              <button
                onClick={clearCart}
                className="text-xs text-slate-400 hover:text-red-600 font-bold"
              >
                Clear Cart
              </button>
            </div>

            {/* Lower-Cost Recommendations if Backend Returned Any */}
            {budgetAlert?.recommendations?.length > 0 && (
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-3xl p-5 space-y-3 mt-4">
                <h4 className="text-xs font-black uppercase tracking-wider text-[#2E7D32]">
                  Lower-Cost Alternatives Suggested by Guardrail Engine
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {budgetAlert.recommendations.map((alt) => (
                    <div
                      key={alt._id}
                      className="flex items-center justify-between gap-2 bg-white border border-emerald-100 rounded-2xl p-3"
                    >
                      <div className="flex items-center space-x-2.5 min-w-0">
                        <img
                          src={alt.image || alt.images?.[0]}
                          alt={alt.title}
                          className="w-10 h-10 rounded-lg object-contain border border-slate-100 p-0.5 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-800 truncate">{alt.title}</p>
                          <p className="text-[11px] font-black text-[#2E7D32]">
                            Rs. {Number(alt.price).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => addToCart(alt, 1)}
                        className="text-[10px] font-black bg-[#2E7D32] text-white px-2.5 py-1.5 rounded-xl shrink-0"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Prominent Budget Summary Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-[10px] font-black uppercase text-[#2E7D32] tracking-wider">
                Real-Time Expenditure Guardrail
              </span>
              <h3 className="text-lg font-black text-slate-900">Budget Summary</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Shopping Budget Target:</span>
                <span className="font-bold text-slate-900">
                  {sessionBudget > 0 ? `Rs. ${sessionBudget.toLocaleString()}` : 'Not set'}
                </span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Cart Subtotal (Spent):</span>
                <span className="font-bold text-slate-900">Rs. {cartTotal.toLocaleString()}</span>
              </div>
              {sessionBudget > 0 && (
                <div className="flex justify-between text-slate-500 pt-2 border-t border-slate-100">
                  <span>Remaining Balance:</span>
                  <span
                    className={`font-black ${
                      remainingBudget < 0 ? 'text-red-600' : 'text-[#2E7D32]'
                    }`}
                  >
                    Rs. {remainingBudget.toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            {/* Dynamic Progress Indicator + Threshold Flags */}
            {sessionBudget > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500">Budget Used</span>
                  <span className="text-slate-900">{Math.round(budgetUsagePercent)}%</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className={`h-full transition-all duration-500 rounded-full ${
                      budgetUsagePercent >= 100
                        ? 'bg-red-600'
                        : budgetUsagePercent >= 90
                        ? 'bg-rose-500'
                        : budgetUsagePercent >= 75
                        ? 'bg-amber-500'
                        : budgetUsagePercent >= 50
                        ? 'bg-yellow-500'
                        : 'bg-[#2E7D32]'
                    }`}
                    style={{ width: `${Math.min(budgetUsagePercent, 100)}%` }}
                  ></div>
                </div>
                <div className="flex gap-2 pt-1">
                  {['50%', '75%', '90%'].map((flag) => {
                    const hit = (budgetAlert?.triggeredThresholds || []).includes(flag);
                    return (
                      <span
                        key={flag}
                        className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${
                          hit
                            ? 'bg-amber-100 border-amber-300 text-amber-900'
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                        }`}
                      >
                        {flag} {hit ? '✓' : ''}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Warning Message Box */}
            <div className={`p-3.5 rounded-2xl border text-xs font-medium ${budgetAlert.color}`}>
              {budgetAlert.message}
            </div>

            {!isAuthenticated && (
              <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded-2xl p-3 text-xs font-medium">
                You&apos;ll be prompted to sign in before finalizing your PayPal order.
              </div>
            )}

            {/* Proceed Action */}
            <button
              onClick={() => navigateTo(isAuthenticated ? 'checkout' : 'login')}
              disabled={isOverBudget}
              className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-wider transition ${
                isOverBudget
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  : 'bg-[#2E7D32] hover:bg-[#256629] text-white shadow-lg shadow-emerald-900/15'
              }`}
            >
              {isOverBudget
                ? 'Adjust Items to Match Budget'
                : isAuthenticated
                ? 'Proceed to PayPal Checkout →'
                : 'Sign In to Checkout →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
