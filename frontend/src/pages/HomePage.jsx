import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { mockCategories, mockProducts, mockPromos, mockTestimonials } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import api, { normalizeProduct } from '../utils/api';

export default function HomePage() {
  const { sessionBudget, cartTotal, remainingBudget, budgetUsagePercent, setIsBudgetModalOpen, navigateTo } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);
  const [categories, setCategories] = useState(mockCategories);
  const [popularPicks, setPopularPicks] = useState(mockProducts.slice(0, 4));
  const [deals, setDeals] = useState(mockProducts.filter((p) => p.isDeal));
  const [recommendedUnderBalance, setRecommendedUnderBalance] = useState(
    mockProducts.filter((p) => remainingBudget <= 0 || p.price <= remainingBudget)
  );

  useEffect(() => {
    let active = true;
    const loadHomeCatalog = async () => {
      try {
        const [catRes, bestRes, dealsRes] = await Promise.all([
          api.get('/products/categories'),
          api.get('/products/bestsellers'),
          api.get('/products', { params: { isDeal: true, limit: 8, sortBy: 'popular' } }),
        ]);

        if (!active) return;

        if (catRes.data?.categories?.length) {
          const merged = catRes.data.categories.map((liveCat) => {
            const fallback = mockCategories.find((m) => m.name === liveCat.name);
            return {
              id: fallback?.id || liveCat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              name: liveCat.name,
              count: liveCat.count,
              img: fallback?.img || liveCat.img,
            };
          });
          setCategories(merged);
        }

        if (bestRes.data?.products?.length) {
          setPopularPicks(bestRes.data.products.slice(0, 4).map(normalizeProduct));
        }

        if (dealsRes.data?.products?.length) {
          setDeals(dealsRes.data.products.map(normalizeProduct));
        }
      } catch (_err) {
        // Gracefully keep mock data if API is unavailable
      }
    };

    loadHomeCatalog();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const loadRecommendations = async () => {
      try {
        const params = { limit: 4, sortBy: 'rating' };
        if (remainingBudget > 0) {
          params.maxPrice = Math.floor(remainingBudget);
        }
        const recRes = await api.get('/products', { params });
        if (active && recRes.data?.products?.length) {
          setRecommendedUnderBalance(recRes.data.products.map(normalizeProduct));
        }
      } catch (_err) {
        // Keep current recommendations on failure
      }
    };
    loadRecommendations();
    return () => {
      active = false;
    };
  }, [remainingBudget]);

  return (
    <div className="space-y-16 pb-20">
      
      {/* 1. HERO SECTION & CONTROL CARD */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 to-white pt-10 pb-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-[#2E7D32] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <span>🛡️</span>
              <span>Next-Generation Grocery Cart</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none">
              Shop Smart. <br />
              <span className="text-[#2E7D32]">Stay Within Budget.</span>
            </h1>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
              Set your budget first and enjoy a smarter grocery shopping experience without unexpected checkout shock. Real-time guardrail alerts warn you at 50%, 75%, and 90%.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setIsBudgetModalOpen(true)}
                className="bg-[#2E7D32] hover:bg-[#256629] text-white font-black px-6 py-3.5 rounded-2xl text-sm transition shadow-lg shadow-emerald-900/15"
              >
                Set Your Budget
              </button>
              <button
                onClick={() => navigateTo('shop')}
                className="bg-white hover:bg-slate-50 text-slate-800 font-bold px-6 py-3.5 rounded-2xl text-sm border border-slate-200 transition"
              >
                Start Shopping →
              </button>
            </div>
          </div>

          {/* Attractive Budget Hero Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 shadow-xl border border-slate-200/80">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase text-[#2E7D32] tracking-wider">Active Shopping Session</span>
                <h3 className="text-lg font-black text-slate-900">Your Shopping Budget</h3>
              </div>
              <button
                onClick={() => setIsBudgetModalOpen(true)}
                className="text-xs text-[#2E7D32] hover:underline font-bold"
              >
                Edit Limit
              </button>
            </div>

            <div className="py-5 space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-3xl font-black text-slate-900">Rs. {sessionBudget.toLocaleString()}</span>
                <span className={`text-xs font-black px-2.5 py-1 rounded-full ${
                  budgetUsagePercent > 100 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-[#2E7D32]'
                }`}>
                  {Math.round(budgetUsagePercent)}% Used
                </span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      budgetUsagePercent >= 100 ? 'bg-red-600' :
                      budgetUsagePercent >= 90 ? 'bg-rose-500' :
                      budgetUsagePercent >= 75 ? 'bg-amber-500' : 'bg-[#2E7D32]'
                    }`}
                    style={{ width: `${Math.min(budgetUsagePercent, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>Spent: Rs. {cartTotal.toLocaleString()}</span>
                  <span className={remainingBudget < 0 ? 'text-red-600' : 'text-slate-900'}>
                    Remaining: Rs. {remainingBudget.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-3.5 text-xs text-slate-600 flex items-center space-x-3">
              <span className="text-xl">💡</span>
              <p>BudgetMart automatically computes cart subtotal against your allocated limit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HERO SLIDER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white shadow-xl min-h-[320px] flex items-center">
          <img
            src={mockPromos[activeSlide].img}
            alt="promo"
            className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="relative z-10 p-8 sm:p-12 max-w-xl space-y-3">
            <span className="bg-[#2E7D32] text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
              {mockPromos[activeSlide].tag}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black">{mockPromos[activeSlide].title}</h2>
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">{mockPromos[activeSlide].subtitle}</p>
            <button
              onClick={() => setIsBudgetModalOpen(true)}
              className="bg-white hover:bg-slate-100 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs transition"
            >
              {mockPromos[activeSlide].cta} →
            </button>
          </div>

          {/* Slider Controls */}
          <div className="absolute bottom-4 right-4 z-10 flex space-x-2">
            {mockPromos.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                className={`w-3 h-3 rounded-full transition ${activeSlide === i ? 'bg-white' : 'bg-white/40'}`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BUDGET SETUP CARD (DEDICATED SECTION) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-3xl p-8 text-center max-w-3xl mx-auto space-y-4">
          <span className="text-3xl">👛</span>
          <h2 className="text-2xl font-black text-slate-900">Set Your Shopping Budget</h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto">
            Decide how much you want to spend before you start shopping. BudgetMart will help you stay on track.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setIsBudgetModalOpen(true)}
              className="bg-[#2E7D32] hover:bg-[#256629] text-white font-black px-6 py-3 rounded-2xl text-xs transition shadow-md"
            >
              Configure Budget (Current: Rs. {sessionBudget.toLocaleString()})
            </button>
          </div>
        </div>
      </section>

      {/* 4. CATEGORY HORIZONTAL SLIDER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Shop by Category</h2>
            <p className="text-slate-400 text-xs sm:text-sm">Fresh and curated grocery aisles</p>
          </div>
          <button onClick={() => navigateTo('shop')} className="text-xs font-bold text-[#2E7D32] hover:underline">
            View All Categories →
          </button>
        </div>

        <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-none">
          {categories.map((c) => (
            <div
              key={c.id}
              onClick={() => navigateTo('shop', null, c.name)}
              className="flex-shrink-0 w-32 sm:w-36 bg-white rounded-2xl border border-slate-200/80 p-3 text-center cursor-pointer hover:border-emerald-500 hover:shadow-md transition group"
            >
              <div className="w-16 h-16 rounded-full mx-auto overflow-hidden mb-2 bg-slate-100">
                <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition" />
              </div>
              <h4 className="font-bold text-slate-800 text-xs line-clamp-1">{c.name}</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">{c.count} Items</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. POPULAR PICKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-2xl font-black text-slate-900">Popular Picks</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Everyday essentials loved by our customers</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {popularPicks.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. SPECIAL OFFERS / DEALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-amber-50/60 border border-amber-200/70 rounded-3xl p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <span className="text-[10px] font-black uppercase text-amber-800 tracking-wider">Limited Time Savings</span>
              <h2 className="text-2xl font-black text-slate-900">Today's Best Deals</h2>
            </div>
            <button onClick={() => navigateTo('shop')} className="text-xs font-bold text-amber-900 hover:underline">
              Browse All Deals →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {deals.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS (BUDGET-FIRST JOURNEY) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl font-black text-slate-900">Your Budget, Always in Control</h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Experience complete transparency from the moment you begin shopping.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Set Your Budget', desc: 'Choose how much you want to spend in Pakistani Rupees.', icon: '🎯' },
            { step: '02', title: 'Shop Freely', desc: 'Browse aisles and add your favorite fresh groceries.', icon: '🛒' },
            { step: '03', title: 'Track Spending', desc: 'Your cart subtotal is automatically calculated in real-time.', icon: '📊' },
            { step: '04', title: 'Get Smart Alerts', desc: 'Receive progressive warnings at 50%, 75%, and 90% usage.', icon: '🔔' },
          ].map((item) => (
            <div key={item.step} className="bg-white rounded-3xl border border-slate-200/80 p-6 relative">
              <span className="text-2xl mb-3 block">{item.icon}</span>
              <span className="text-[10px] font-black text-[#2E7D32] uppercase tracking-widest">{item.step}</span>
              <h3 className="font-black text-slate-900 text-base mt-1">{item.title}</h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. RECOMMENDED FOR YOUR REMAINING BUDGET */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6 flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Recommended For Your Basket</h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              {remainingBudget > 0
                ? `You still have Rs. ${remainingBudget.toLocaleString()} available. These items fit comfortably:`
                : 'Items tailored for daily grocery needs.'}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {recommendedUnderBalance.slice(0, 4).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl font-black text-slate-900">What Our Customers Say</h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Thousands of families in Pakistan trust BudgetMart for monthly shopping peace of mind.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockTestimonials.map((t) => (
            <div key={t.id} className="bg-white rounded-3xl border border-slate-200/80 p-6 flex flex-col justify-between">
              <p className="text-xs text-slate-600 italic leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center space-x-3 mt-6 pt-4 border-t border-slate-100">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="text-xs font-black text-slate-900">{t.name}</h4>
                  <p className="text-[10px] text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}