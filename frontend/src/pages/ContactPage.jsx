import React, { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 pb-24">
      <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
        <h1 className="text-3xl font-black text-slate-900">Get in Touch</h1>
        <p className="text-slate-500 text-xs sm:text-sm">Have feedback on our budget guardrail system or need order assistance?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-5">
          {submitted ? (
            <div className="text-center py-12">
              <span className="text-3xl">📨</span>
              <h4 className="font-bold text-slate-900 text-sm mt-3">Message Received!</h4>
              <p className="text-xs text-slate-400 mt-1">Our customer experience team will reply within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-600 block mb-1">Your Name</label>
                <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3" />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Email Address</label>
                <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3" />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Message</label>
                <textarea required rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"></textarea>
              </div>
              <button type="submit" className="w-full bg-[#2E7D32] text-white font-black py-3.5 rounded-xl text-xs uppercase">
                Send Message
              </button>
            </form>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-3">
            <h4 className="font-black text-slate-900 text-sm">Customer Helpline</h4>
            <p className="text-xs text-slate-600">UAN: (042) 111-BUDGET (283438)</p>
            <p className="text-xs text-slate-600">Email: support@budgetmart.pk</p>
          </div>
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-3">
            <h4 className="font-black text-slate-900 text-sm">Headquarters & Fulfillment Hub</h4>
            <p className="text-xs text-slate-600">Plot 18, Commercial Zone, Gulberg III, Lahore, Pakistan</p>
          </div>
        </div>
      </div>
    </div>
  );
}