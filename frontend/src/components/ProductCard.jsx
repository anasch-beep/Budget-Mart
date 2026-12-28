import React from 'react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { cart, cartTotal, sessionBudget, addToCart, updateQuantity, wishlist, toggleWishlist, navigateTo } = useStore();

  const cartItem = cart.find((i) => i._id === product._id);
  const qty = cartItem ? cartItem.quantity : 0;
  const isFav = wishlist.includes(product._id);

  // Budget contextual metrics
  const productShare = sessionBudget > 0 ? ((product.price / sessionBudget) * 100).toFixed(1) : 0;
  const nextTotal = cartTotal + product.price;
  const willOverrun = sessionBudget > 0 && nextTotal > sessionBudget;
  const willTriggerWarning = sessionBudget > 0 && (nextTotal / sessionBudget) >= 0.9 && (cartTotal / sessionBudget) < 0.9;

  return (
    <div className="group bg-white rounded-3xl border border-slate-200/80 hover:border-emerald-500/60 p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 relative">
      
      {/* Badges & Wishlist */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex flex-col gap-1">
          {product.badge && (
            <span className="bg-emerald-100 text-[#2E7D32] text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
              {product.badge}
            </span>
          )}
          {product.discount && (
            <span className="bg-amber-100 text-amber-900 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
              {product.discount}
            </span>
          )}
        </div>
        <button
          onClick={() => toggleWishlist(product._id)}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition ${
            isFav ? 'bg-rose-50 text-rose-500 scale-110' : 'bg-slate-100 hover:bg-slate-200 text-slate-400'
          }`}
        >
          {isFav ? '❤️' : '🤍'}
        </button>
      </div>

      {/* Visual Image */}
      <div
        onClick={() => navigateTo('product-details', product)}
        className="h-44 sm:h-48 rounded-2xl overflow-hidden mb-3 bg-white border border-slate-100 cursor-pointer flex items-center justify-center p-2"
      >
        <img
          src={product.image || product.images?.[0]}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="flex-1 cursor-pointer" onClick={() => navigateTo('product-details', product)}>
        <p className="text-[11px] font-bold text-[#2E7D32] uppercase tracking-wide">{product.category}</p>
        <h3 className="font-bold text-slate-900 text-sm leading-snug group-hover:text-[#2E7D32] transition line-clamp-1">
          {product.title}
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">{product.unit || product.size?.[0] || 'Standard Pack'}</p>

        {/* Rating */}
        <div className="flex items-center space-x-1 mt-1 text-xs text-slate-500">
          <span className="text-amber-400 font-bold">★</span>
          <span className="font-bold text-slate-700">{product.rating}</span>
          <span className="text-[11px] text-slate-400">({product.reviews})</span>
        </div>

        {/* Contextual Budget Indicator */}
        {sessionBudget > 0 && (
          <div className="mt-2.5 py-1 px-2 rounded-xl bg-slate-50 border border-slate-100 text-[10px] text-slate-600 flex items-center justify-between">
            <span>Budget Impact:</span>
            <span className="font-bold text-[#2E7D32]">{productShare}% of budget</span>
          </div>
        )}
      </div>

      {/* Pricing & Cart Action */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <div>
          <div className="flex items-baseline space-x-1.5">
            <span className="text-base sm:text-lg font-black text-slate-900">Rs. {product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-slate-400 line-through">Rs. {product.originalPrice}</span>
            )}
          </div>
        </div>

        {/* Quantity Toggle / Add Button */}
        {qty === 0 ? (
          <button
            onClick={() => addToCart(product)}
            className={`px-3.5 py-2 rounded-2xl text-xs font-black transition active:scale-95 shadow-sm ${
              willOverrun
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-[#2E7D32] hover:bg-[#256629] text-white'
            }`}
          >
            {willOverrun ? '+ Overrun' : '+ Add'}
          </button>
        ) : (
          <div className="flex items-center bg-slate-100 rounded-2xl p-1 border border-slate-200">
            <button
              onClick={() => updateQuantity(product._id, -1)}
              className="w-6 h-6 rounded-xl bg-white hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center shadow-sm"
            >
              -
            </button>
            <span className="px-2 text-xs font-black text-slate-900">{qty}</span>
            <button
              onClick={() => updateQuantity(product._id, 1)}
              className="w-6 h-6 rounded-xl bg-[#2E7D32] hover:bg-[#256629] text-white font-bold text-xs flex items-center justify-center shadow-sm"
            >
              +
            </button>
          </div>
        )}
      </div>

      {/* Micro Alert on item hover if it causes breach */}
      {willOverrun && qty === 0 && (
        <span className="text-[10px] text-red-600 font-bold mt-1 text-right">
          ⚠️ Exceeds current limit
        </span>
      )}
    </div>
  );
}