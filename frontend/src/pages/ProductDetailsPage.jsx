import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import api, { normalizeProduct } from '../utils/api';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { selectedProduct, cartTotal, sessionBudget, addToCart, navigateTo } = useStore();

  const [product, setProduct] = useState(selectedProduct);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(!selectedProduct || selectedProduct._id !== id);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    const loadDetails = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const [prodRes, simRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/products/${id}/similar`),
        ]);
        if (!active) return;
        setProduct(normalizeProduct(prodRes.data?.product));
        setSimilar((simRes.data?.products || []).map(normalizeProduct));
      } catch (_err) {
        if (active && !selectedProduct) setNotFound(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadDetails();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading && !product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-24 text-center text-xs font-bold text-slate-400">
        Loading product details from MongoDB...
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="text-center py-24 space-y-3">
        <p className="text-sm font-bold text-slate-600">Product not found.</p>
        <button
          onClick={() => navigateTo('shop')}
          className="text-xs text-[#2E7D32] underline font-bold"
        >
          Back to Catalog
        </button>
      </div>
    );
  }

  const p = product;
  const nextTotal = cartTotal + Number(p.price || 0);
  const nextPercent = sessionBudget > 0 ? (nextTotal / sessionBudget) * 100 : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 pb-24 space-y-14">
      <div>
        <button
          onClick={() => navigateTo('shop')}
          className="text-xs font-bold text-slate-500 hover:text-[#2E7D32] mb-6 flex items-center space-x-1"
        >
          <span>← Back to Catalog</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10">
          <div className="rounded-2xl overflow-hidden bg-white border border-slate-100 h-80 sm:h-96 flex items-center justify-center p-4">
            <img src={p.image || p.images?.[0]} alt={p.title} className="w-full h-full object-contain" />
          </div>

          <div className="space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-black text-[#2E7D32] uppercase tracking-wider">
                  {p.category}
                </span>
                {p.brand && <span className="text-xs text-slate-400">· {p.brand}</span>}
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{p.title}</h1>
              <p className="text-xs text-slate-400 mt-0.5">
                {p.unit || p.size?.[0] || 'Standard Pack'}
                {p.stockLevel !== undefined ? ` · ${p.stockLevel} in stock` : ''}
              </p>

              <div className="flex items-center space-x-2 mt-3 text-xs">
                <span className="text-amber-400 font-bold">★ {p.rating}</span>
                <span className="text-slate-400">({p.reviews} verified buyer reviews)</span>
              </div>

              <div className="mt-4 flex items-baseline space-x-2">
                <span className="text-3xl font-black text-slate-900">
                  Rs. {Number(p.price).toLocaleString()}
                </span>
                {p.originalPrice && (
                  <span className="text-sm text-slate-400 line-through">
                    Rs. {Number(p.originalPrice).toLocaleString()}
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 mt-4 leading-relaxed">{p.description}</p>
            </div>

            {/* DEDICATED BUDGET IMPACT AUDIT CARD */}
            <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-4 space-y-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#2E7D32]">
                Budget Impact Analysis
              </h4>
              <div className="text-xs space-y-1 text-slate-700">
                <div className="flex justify-between">
                  <span>Current Budget Limit:</span>
                  <span className="font-bold">
                    {sessionBudget > 0 ? `Rs. ${sessionBudget.toLocaleString()}` : 'Not Set'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Current Cart Spending:</span>
                  <span className="font-bold">Rs. {cartTotal.toLocaleString()}</span>
                </div>
                {sessionBudget > 0 && (
                  <div className="flex justify-between pt-1 border-t border-emerald-200/60 font-black">
                    <span>After Adding This Item:</span>
                    <span className={nextTotal > sessionBudget ? 'text-red-600' : 'text-[#2E7D32]'}>
                      {Math.round(nextPercent)}% of budget used
                      {nextTotal > sessionBudget ? ' (Will be blocked!)' : ''}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => addToCart(p, 1)}
                className="flex-1 bg-[#2E7D32] hover:bg-[#256629] text-white font-black py-3.5 rounded-2xl text-xs uppercase tracking-wider shadow-md transition"
              >
                Add to Basket (Rs. {Number(p.price).toLocaleString()})
              </button>
              <Link
                to={`/custom-request?productId=${p._id}&title=${encodeURIComponent(p.title)}`}
                className="px-5 py-3.5 rounded-2xl text-xs font-black border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-center transition"
              >
                📏 Custom Size
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products from MongoDB */}
      {similar.length > 0 && (
        <section className="space-y-5">
          <div>
            <h2 className="text-xl font-black text-slate-900">Similar Products</h2>
            <p className="text-xs text-slate-400">More options from {p.category}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similar.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
