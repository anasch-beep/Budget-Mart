import React from 'react';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 pb-24 space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-black uppercase text-[#2E7D32] tracking-wider">Our Core Philosophy</span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900">About BudgetMart</h1>
        <p className="text-slate-600 text-sm leading-relaxed">
          Traditional shopping apps are designed to make you spend more. BudgetMart was built to put your household finances first.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <h3 className="text-xl font-black text-slate-900">Your Budget First. Shopping Second.</h3>
          <p>
            In an inflationary grocery environment, consumers often experience anxiety at the cashier or checkout counter. BudgetMart changes the dynamic by establishing a budget ceiling prior to product discovery.
          </p>
          <p>
            Our active guardrail architecture keeps users informed of their exact remaining balance with continuous threshold warnings at 50%, 75%, and 90%.
          </p>
        </div>
        <div className="rounded-3xl overflow-hidden bg-slate-100 h-72">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80"
            alt="shopping market"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
        {[
          { title: 'Financial Awareness', desc: 'Continuous transparency instead of hidden checkout surprises.' },
          { title: 'Peak Freshness', desc: 'Direct farm arrivals from local growers across Punjab.' },
          { title: 'Zero Waste', desc: 'Buy only what you need and what fits your pre-set budget.' }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-3xl border border-slate-200/80 p-6">
            <h4 className="font-black text-slate-900 text-base">{item.title}</h4>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}