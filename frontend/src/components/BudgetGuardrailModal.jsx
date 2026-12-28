import React from 'react';
import { useStore } from '../context/StoreContext';

export default function BudgetGuardrailModal() {
  const { guardrailBlock, clearGuardrailBlock, addToCart, setIsBudgetModalOpen } = useStore();

  if (!guardrailBlock) return null;

  const {
    message,
    overrunAmount = 0,
    sessionBudget = 0,
    projectedTotal = 0,
    currentCartTotal = 0,
    attemptedProduct,
    recommendations = [],
  } = guardrailBlock;

  const handleSwapAdd = async (altProduct) => {
    clearGuardrailBlock();
    await addToCart(altProduct, 1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-red-200">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-red-100">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center text-2xl shrink-0">
              🛡️
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-red-600">
                Hard-Cap Expenditure Guardrail Triggered
              </span>
              <h3 className="text-xl font-black text-slate-900">Addition Blocked — Over Budget</h3>
            </div>
          </div>
          <button
            onClick={clearGuardrailBlock}
            className="text-slate-400 hover:text-slate-700 font-bold text-lg px-2"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <p className="text-xs sm:text-sm text-red-800 bg-red-50 border border-red-200 rounded-2xl p-4 mt-4 font-medium leading-relaxed">
          {message}
        </p>

        {/* Budget Breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5 text-center">
          <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
            <p className="text-[10px] font-bold uppercase text-slate-400">Budget Limit</p>
            <p className="text-sm font-black text-slate-900 mt-0.5">
              Rs. {Number(sessionBudget).toLocaleString()}
            </p>
          </div>
          <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
            <p className="text-[10px] font-bold uppercase text-slate-400">Current Cart</p>
            <p className="text-sm font-black text-slate-900 mt-0.5">
              Rs. {Number(currentCartTotal).toLocaleString()}
            </p>
          </div>
          <div className="bg-rose-50 rounded-2xl p-3 border border-rose-100">
            <p className="text-[10px] font-bold uppercase text-rose-500">Projected Total</p>
            <p className="text-sm font-black text-rose-700 mt-0.5">
              Rs. {Number(projectedTotal).toLocaleString()}
            </p>
          </div>
          <div className="bg-red-50 rounded-2xl p-3 border border-red-200">
            <p className="text-[10px] font-bold uppercase text-red-500">Overrun</p>
            <p className="text-sm font-black text-red-700 mt-0.5">
              +Rs. {Number(overrunAmount).toLocaleString()}
            </p>
          </div>
        </div>

        {attemptedProduct && (
          <div className="flex items-center space-x-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 mb-5 text-xs">
            {attemptedProduct.image && (
              <img
                src={attemptedProduct.image}
                alt={attemptedProduct.title}
                className="w-12 h-12 rounded-xl object-contain bg-white border border-slate-100 p-1"
              />
            )}
            <div className="flex-1">
              <p className="font-bold text-slate-900">{attemptedProduct.title}</p>
              <p className="text-slate-500">
                Rs. {Number(attemptedProduct.price).toLocaleString()} · Blocked to protect your limit
              </p>
            </div>
          </div>
        )}

        {/* Lower-Cost Alternative Recommendations */}
        {recommendations.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#2E7D32]">
                Recommended Lower-Cost Alternatives
              </h4>
              <span className="text-[11px] text-slate-400">Fits your remaining balance</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recommendations.map((alt) => (
                <div
                  key={alt._id}
                  className="flex items-center justify-between gap-3 p-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/40"
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <img
                      src={alt.image || alt.images?.[0]}
                      alt={alt.title}
                      className="w-12 h-12 rounded-xl object-contain bg-white border border-slate-100 p-1 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">{alt.title}</p>
                      <p className="text-[11px] font-black text-[#2E7D32]">
                        Rs. {Number(alt.price).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSwapAdd(alt)}
                    className="bg-[#2E7D32] hover:bg-[#256629] text-white text-[11px] font-black px-3 py-1.5 rounded-xl shrink-0 transition"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-slate-100">
          <button
            onClick={clearGuardrailBlock}
            className="flex-1 py-3 rounded-2xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
          >
            Keep Current Cart
          </button>
          <button
            onClick={() => {
              clearGuardrailBlock();
              setIsBudgetModalOpen(true);
            }}
            className="flex-1 py-3 rounded-2xl text-xs font-black bg-[#2E7D32] hover:bg-[#256629] text-white transition"
          >
            Adjust Session Budget
          </button>
        </div>
      </div>
    </div>
  );
}
