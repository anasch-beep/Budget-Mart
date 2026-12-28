import React from 'react';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { navigateTo } = useStore();

  return (
    <footer className="bg-slate-900 text-slate-400 text-xs py-14 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-8 h-8 rounded-xl bg-[#2E7D32] flex items-center justify-center text-white text-base font-bold">🛒</div>
            <span className="text-xl font-black text-white">Budget<span className="text-emerald-400">Mart</span></span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Pakistan's first budget-first grocery marketplace. Setting session limits before discovery to guarantee financial peace of mind.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black text-white text-sm mb-3">Explore</h4>
          <ul className="space-y-2">
            <li><button onClick={() => navigateTo('home')} className="hover:text-white transition">Home</button></li>
            <li><button onClick={() => navigateTo('shop')} className="hover:text-white transition">Shop Catalog</button></li>
            <li><button onClick={() => navigateTo('custom-request')} className="hover:text-white transition">Custom Size Request</button></li>
            <li><button onClick={() => navigateTo('profile')} className="hover:text-white transition">My Account & Orders</button></li>
            <li><button onClick={() => navigateTo('about')} className="hover:text-white transition">About Philosophy</button></li>
            <li><button onClick={() => navigateTo('contact')} className="hover:text-white transition">Helpline & Support</button></li>
          </ul>
        </div>

        {/* Guardrail Tech */}
        <div>
          <h4 className="font-black text-white text-sm mb-3">Guardrail Engine</h4>
          <ul className="space-y-2 text-slate-400">
            <li>• Real-Time Percentage Gauges</li>
            <li>• 50%, 75%, 90% Threshold Triggers</li>
            <li>• Overrun Checkout Prevention</li>
            <li>• Product Share Impact Calculation</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-3">
          <h4 className="font-black text-white text-sm">Stay Within Budget</h4>
          <p className="text-slate-400">Subscribe for weekly price-drop alerts and smart shopping tips.</p>
          <div className="flex space-x-2">
            <input
              type="email"
              placeholder="Email address"
              className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white outline-none w-full"
            />
            <button className="bg-[#2E7D32] text-white font-bold px-3 py-2 rounded-xl text-xs">Join</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 mt-10 border-t border-slate-800/80 flex flex-wrap justify-between items-center text-[11px] text-slate-500">
        <p>© 2026 BudgetMart Technologies Inc. All rights reserved.</p>
        <p>Final Year Project: Budget-First Grocery Commerce Platform</p>
      </div>
    </footer>
  );
}