import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { mockCategories, mockProducts } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import api, { normalizeProduct } from '../utils/api';

const PAGE_LIMIT = 24;

export default function ShopPage() {
  const { selectedCategory, setSelectedCategory } = useStore();
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [onlyDeals, setOnlyDeals] = useState(false);
  const [page, setPage] = useState(1);

  const [categories, setCategories] = useState(mockCategories);
  const [totalAllProducts, setTotalAllProducts] = useState(mockProducts.length);
  const [products, setProducts] = useState([]);
  const [totalFiltered, setTotalFiltered] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  // Reset page when category, sort, or deal filter changes
  useEffect(() => {
    setPage(1);
  }, [selectedCategory, sortBy, onlyDeals]);

  // Load live category counts from MongoDB
  useEffect(() => {
    let active = true;
    const loadCategories = async () => {
      try {
        const res = await api.get('/products/categories');
        if (!active || !res.data?.categories) return;
        const formatted = res.data.categories.map((cat) => ({
          id: cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          name: cat.name,
          count: cat.count,
        }));
        setCategories(formatted);
        setTotalAllProducts(res.data.totalProducts || 0);
      } catch (_err) {
        // Fallback keeps default category list
      }
    };
    loadCategories();
    return () => {
      active = false;
    };
  }, []);

  // Load live paginated products from MongoDB
  useEffect(() => {
    let active = true;
    const loadProducts = async () => {
      setLoading(true);
      setApiError(false);
      try {
        const sortMap = {
          popular: 'popular',
          'price-low': 'priceAsc',
          'price-high': 'priceDesc',
          rating: 'rating',
        };

        const params = {
          page,
          limit: PAGE_LIMIT,
          sortBy: sortMap[sortBy] || 'popular',
        };
        if (selectedCategory && selectedCategory !== 'All') {
          params.category = selectedCategory;
        }
        if (debouncedSearch) {
          params.search = debouncedSearch;
        }
        if (onlyDeals) {
          params.isDeal = true;
        }

        const res = await api.get('/products', { params });
        if (!active) return;

        setProducts((res.data.products || []).map(normalizeProduct));
        setTotalFiltered(res.data.total ?? 0);
        setTotalPages(res.data.totalPages ?? 1);
      } catch (_err) {
        if (!active) return;
        setApiError(true);
        const fallback = mockProducts.filter((p) => {
          const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
          const searchMatch = p.title.toLowerCase().includes(debouncedSearch.toLowerCase());
          const dealMatch = !onlyDeals || p.isDeal;
          return catMatch && searchMatch && dealMatch;
        });
        setProducts(fallback);
        setTotalFiltered(fallback.length);
        setTotalPages(1);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProducts();
    return () => {
      active = false;
    };
  }, [selectedCategory, debouncedSearch, sortBy, onlyDeals, page]);

  const startIdx = totalFiltered === 0 ? 0 : (page - 1) * PAGE_LIMIT + 1;
  const endIdx = Math.min(page * PAGE_LIMIT, totalFiltered);

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages) return;
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-24">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Left Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 space-y-5">
            <h3 className="font-black text-slate-900 text-sm uppercase tracking-wider">Aisles & Categories</h3>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition ${
                  selectedCategory === 'All' ? 'bg-[#2E7D32] text-white' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                All Categories ({totalAllProducts})
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.name)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition flex justify-between items-center ${
                    selectedCategory === c.name ? 'bg-[#2E7D32] text-white' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{c.name}</span>
                  <span className="text-[10px] opacity-70">({c.count})</span>
                </button>
              ))}
            </div>

            {/* Deals Filter Toggle */}
            <div className="pt-4 border-t border-slate-100">
              <label className="flex items-center space-x-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyDeals}
                  onChange={(e) => setOnlyDeals(e.target.checked)}
                  className="rounded text-[#2E7D32] focus:ring-[#2E7D32]"
                />
                <span>Show On-Sale Deals Only</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Main Grid Area */}
        <div className="flex-1 space-y-6">
          {/* Header with Search & Sort */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-4 flex flex-wrap justify-between items-center gap-4">
            <div className="flex-1 max-w-sm relative">
              <input
                type="text"
                placeholder="Search 500+ groceries (e.g. Milk, Rice, Chips)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-full py-2 pl-9 pr-4 text-xs font-medium outline-none focus:border-[#2E7D32]"
              />
              <span className="absolute left-3 top-2.5 text-xs text-slate-400">🔍</span>
            </div>

            <div className="flex items-center space-x-2 text-xs">
              <span className="text-slate-500 font-bold">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-bold text-slate-700 outline-none"
              >
                <option value="popular">Popular Picks</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Live Results Summary Bar */}
          <div className="flex flex-wrap justify-between items-center px-1 text-xs text-slate-500 font-semibold">
            <span>
              {loading
                ? 'Loading products from live catalog...'
                : `Showing ${startIdx}–${endIdx} of ${totalFiltered} products${
                    selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''
                  } · Page ${page} of ${totalPages}`}
            </span>
            {apiError && (
              <span className="text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full text-[11px]">
                Offline fallback active
              </span>
            )}
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-slate-200/80 p-5 h-80 animate-pulse space-y-3"
                >
                  <div className="h-44 bg-slate-100 rounded-2xl" />
                  <div className="h-3 bg-slate-100 rounded w-1/3" />
                  <div className="h-4 bg-slate-100 rounded w-3/4" />
                  <div className="h-8 bg-slate-100 rounded-xl mt-4" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
              <span className="text-4xl">🧺</span>
              <p className="font-bold text-slate-700 text-sm mt-3">No grocery items found</p>
              <p className="text-xs text-slate-400 mt-1">Try changing category filters or search keywords.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {!loading && totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                ← Previous
              </button>
              <span className="text-xs font-black text-slate-700 px-3">
                Page {page} / {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#2E7D32] text-white hover:bg-[#256629] disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
