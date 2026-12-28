import React, { useEffect, useState, useCallback } from 'react';
import { useStore } from '../context/StoreContext';
import api from '../utils/api';

const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Returned'];
const REQUEST_STATUSES = ['Pending', 'Approved', 'Rejected'];
const CATEGORIES = [
  'Fruits & Vegetables',
  'Dairy & Eggs',
  'Meat & Seafood',
  'Bakery',
  'Beverages',
  'Snacks',
  'Frozen Foods',
  'Pantry Essentials',
  'Household',
  'Personal Care',
];

const EMPTY_PRODUCT = {
  title: '',
  description: '',
  price: '',
  category: 'Pantry Essentials',
  brand: 'BudgetMart',
  unit: '',
  stockLevel: '50',
  images: '',
  isDeal: false,
};

export default function AdminDashboardPage() {
  const { showToast } = useStore();
  const [activeTab, setActiveTab] = useState('stats');

  // Stats
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(false);

  // Products CRUD
  const [products, setProducts] = useState([]);
  const [prodPage, setProdPage] = useState(1);
  const [prodTotalPages, setProdTotalPages] = useState(1);
  const [prodTotal, setProdTotal] = useState(0);
  const [prodSearch, setProdSearch] = useState('');
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [showProdForm, setShowProdForm] = useState(false);
  const [editingProdId, setEditingProdId] = useState(null);
  const [prodForm, setProdForm] = useState(EMPTY_PRODUCT);
  const [uploadingProdImg, setUploadingProdImg] = useState(false);

  // Orders
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Users
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Custom Requests
  const [customRequests, setCustomRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [notesDraft, setNotesDraft] = useState({});

  const loadStats = useCallback(async () => {
    setLoadingStats(true);
    try {
      const res = await api.get('/admin/dashboard-stats');
      setStats(res.data?.stats || null);
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to load stats', 'error');
    } finally {
      setLoadingStats(false);
    }
  }, [showToast]);

  const loadProducts = useCallback(async () => {
    setLoadingProducts(true);
    try {
      const res = await api.get('/products', {
        params: { page: prodPage, limit: 15, search: prodSearch.trim() || undefined },
      });
      setProducts(res.data?.products || []);
      setProdTotal(res.data?.total || 0);
      setProdTotalPages(res.data?.totalPages || 1);
    } catch {
      showToast('Failed to load products', 'error');
    } finally {
      setLoadingProducts(false);
    }
  }, [prodPage, prodSearch, showToast]);

  const loadOrders = useCallback(async () => {
    setLoadingOrders(true);
    try {
      const res = await api.get('/admin/orders');
      setOrders(res.data?.orders || []);
    } catch {
      showToast('Failed to load orders', 'error');
    } finally {
      setLoadingOrders(false);
    }
  }, [showToast]);

  const loadUsers = useCallback(async () => {
    setLoadingUsers(true);
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data?.users || []);
    } catch {
      showToast('Failed to load users', 'error');
    } finally {
      setLoadingUsers(false);
    }
  }, [showToast]);

  const loadRequests = useCallback(async () => {
    setLoadingRequests(true);
    try {
      const res = await api.get('/admin/custom-requests');
      const list = res.data?.customRequests || [];
      setCustomRequests(list);
      const drafts = {};
      list.forEach((r) => {
        drafts[r._id] = r.adminNotes || '';
      });
      setNotesDraft(drafts);
    } catch {
      showToast('Failed to load custom requests', 'error');
    } finally {
      setLoadingRequests(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (activeTab === 'stats') loadStats();
    if (activeTab === 'products') loadProducts();
    if (activeTab === 'orders') loadOrders();
    if (activeTab === 'users') loadUsers();
    if (activeTab === 'requests') loadRequests();
  }, [activeTab, loadStats, loadProducts, loadOrders, loadUsers, loadRequests]);

  // Product Form Handlers
  const openCreateProduct = () => {
    setEditingProdId(null);
    setProdForm(EMPTY_PRODUCT);
    setShowProdForm(true);
  };

  const openEditProduct = (p) => {
    setEditingProdId(p._id);
    setProdForm({
      title: p.title || '',
      description: p.description || '',
      price: String(p.price ?? ''),
      category: p.category || 'Pantry Essentials',
      brand: p.brand || 'BudgetMart',
      unit: p.unit || p.size?.[0] || '',
      stockLevel: String(p.stockLevel ?? 0),
      images: (p.images || []).join(', '),
      isDeal: Boolean(p.isDeal),
    });
    setShowProdForm(true);
  };

  const handleProductImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingProdImg(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await api.post('/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setProdForm((prev) => ({ ...prev, images: res.data?.imageURL || prev.images }));
      showToast('Product image uploaded');
    } catch (err) {
      showToast(err?.response?.data?.message || 'Image upload failed', 'error');
    } finally {
      setUploadingProdImg(false);
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const payload = {
      title: prodForm.title.trim(),
      description: prodForm.description.trim(),
      price: Number(prodForm.price),
      category: prodForm.category,
      brand: prodForm.brand.trim() || 'BudgetMart',
      unit: prodForm.unit.trim(),
      size: prodForm.unit.trim() ? [prodForm.unit.trim()] : [],
      stockLevel: Number(prodForm.stockLevel) || 0,
      images: prodForm.images
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      isDeal: Boolean(prodForm.isDeal),
    };
    try {
      if (editingProdId) {
        await api.put(`/admin/products/${editingProdId}`, payload);
        showToast('Product updated');
      } else {
        await api.post('/admin/products', payload);
        showToast('Product created');
      }
      setShowProdForm(false);
      await loadProducts();
    } catch (err) {
      showToast(err?.response?.data?.message || 'Failed to save product', 'error');
    }
  };

  const handleDeleteProduct = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await api.delete(`/admin/products/${id}`);
      showToast('Product deleted', 'info');
      await loadProducts();
    } catch (err) {
      showToast(err?.response?.data?.message || 'Delete failed', 'error');
    }
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, { status });
      showToast(`Order updated to ${status}`);
      await loadOrders();
    } catch (err) {
      showToast(err?.response?.data?.message || 'Order status update failed', 'error');
    }
  };

  const handleUpdateRequestStatus = async (reqId, status) => {
    try {
      await api.put(`/admin/custom-request/${reqId}/status`, {
        status,
        adminNotes: notesDraft[reqId] ?? '',
      });
      showToast(`Custom request marked ${status}`);
      await loadRequests();
    } catch (err) {
      showToast(err?.response?.data?.message || 'Request update failed', 'error');
    }
  };

  const TABS = [
    { id: 'stats', label: 'Dashboard Stats' },
    { id: 'products', label: 'Manage Products' },
    { id: 'orders', label: 'Manage Orders' },
    { id: 'users', label: 'Manage Users' },
    { id: 'requests', label: 'Custom Requests' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 pb-24 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-wider text-purple-700 bg-purple-100 px-2.5 py-1 rounded-full">
            Administrator Panel
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            BudgetMart Admin Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Live MongoDB analytics, full Product CRUD, order lifecycle, users, and custom size reviews.
          </p>
        </div>
        {activeTab === 'products' && (
          <button
            onClick={openCreateProduct}
            className="bg-[#2E7D32] hover:bg-[#256629] text-white text-xs font-black px-5 py-3 rounded-2xl shadow-md transition"
          >
            + Add New Product
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-black transition ${
              activeTab === t.id
                ? 'bg-[#2E7D32] text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: DASHBOARD STATS */}
      {activeTab === 'stats' && (
        loadingStats || !stats ? (
          <div className="text-center py-16 text-xs font-bold text-slate-400">
            Loading live dashboard metrics...
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-3xl border border-slate-200 p-6">
                <p className="text-[10px] font-black uppercase text-slate-400">Total Revenue</p>
                <p className="text-2xl font-black text-[#2E7D32] mt-1">
                  Rs. {stats.revenue.totalRevenue.toLocaleString()}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {stats.revenue.paidOrdersCount} paid orders · Avg Rs.{' '}
                  {stats.revenue.averageOrderValue.toLocaleString()}
                </p>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200 p-6">
                <p className="text-[10px] font-black uppercase text-slate-400">Products</p>
                <p className="text-2xl font-black text-slate-900 mt-1">
                  {stats.products.totalProducts}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {stats.products.lowStockProducts} low stock · {stats.products.outOfStockProducts} out
                </p>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200 p-6">
                <p className="text-[10px] font-black uppercase text-slate-400">Registered Users</p>
                <p className="text-2xl font-black text-slate-900 mt-1">{stats.users.totalUsers}</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {stats.users.customerCount} customers · {stats.users.adminCount} admins
                </p>
              </div>
              <div className="bg-white rounded-3xl border border-slate-200 p-6">
                <p className="text-[10px] font-black uppercase text-slate-400">Custom Requests</p>
                <p className="text-2xl font-black text-amber-600 mt-1">
                  {stats.customRequests.pendingCustomRequests}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Pending of {stats.customRequests.totalCustomRequests} total
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Active Budget Session Metrics */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <h3 className="text-sm font-black text-slate-900">Active Budget Session Metrics</h3>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="bg-emerald-50 rounded-2xl p-4">
                    <p className="text-[10px] font-bold text-[#2E7D32] uppercase">Active Sessions</p>
                    <p className="text-xl font-black text-slate-900 mt-1">
                      {stats.budgetSessions.activeSessions}
                    </p>
                  </div>
                  <div className="bg-red-50 rounded-2xl p-4">
                    <p className="text-[10px] font-bold text-red-600 uppercase">Exceeded Sessions</p>
                    <p className="text-xl font-black text-red-700 mt-1">
                      {stats.budgetSessions.exceededSessions}
                    </p>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-4">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Avg Initial Budget</p>
                    <p className="text-base font-black text-slate-900 mt-1">
                      Rs. {stats.budgetSessions.averageInitialBudget.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-4">
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Avg Remaining</p>
                    <p className="text-base font-black text-slate-900 mt-1">
                      Rs. {stats.budgetSessions.averageRemainingBudget.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Status Breakdown */}
              <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <h3 className="text-sm font-black text-slate-900">
                  Order Status Breakdown ({stats.orders.totalOrders} total)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  {ORDER_STATUSES.map((st) => (
                    <div key={st} className="bg-slate-50 border border-slate-100 rounded-2xl p-3">
                      <p className="text-[10px] font-bold text-slate-500 uppercase">{st}</p>
                      <p className="text-lg font-black text-slate-900 mt-0.5">
                        {stats.orders.statusBreakdown?.[st] ?? 0}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )
      )}

      {/* TAB 2: MANAGE PRODUCTS */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              placeholder="Search products by title..."
              value={prodSearch}
              onChange={(e) => {
                setProdSearch(e.target.value);
                setProdPage(1);
              }}
              className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs w-full sm:w-80 outline-none focus:border-[#2E7D32]"
            />
            <span className="text-xs font-bold text-slate-500">{prodTotal} products in MongoDB</span>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingProducts ? (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400 font-bold">
                      Loading products...
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p._id} className="hover:bg-slate-50/70">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          {p.images?.[0] && (
                            <img
                              src={p.images[0]}
                              alt={p.title}
                              className="w-10 h-10 rounded-lg object-contain bg-white border border-slate-100 p-0.5"
                            />
                          )}
                          <div>
                            <p className="font-bold text-slate-900">{p.title}</p>
                            <p className="text-[10px] text-slate-400">{p.brand}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-600">{p.category}</td>
                      <td className="p-4 font-black text-slate-900">Rs. {p.price}</td>
                      <td className="p-4">
                        <span
                          className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                            p.stockLevel === 0
                              ? 'bg-red-100 text-red-700'
                              : p.stockLevel <= 10
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-[#2E7D32]'
                          }`}
                        >
                          {p.stockLevel}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          onClick={() => openEditProduct(p)}
                          className="text-xs font-bold text-blue-600 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p._id, p.title)}
                          className="text-xs font-bold text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {prodTotalPages > 1 && (
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setProdPage((p) => Math.max(1, p - 1))}
                disabled={prodPage === 1}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 disabled:opacity-40"
              >
                ← Prev
              </button>
              <span className="text-xs font-bold text-slate-600">
                Page {prodPage} / {prodTotalPages}
              </span>
              <button
                onClick={() => setProdPage((p) => Math.min(prodTotalPages, p + 1))}
                disabled={prodPage === prodTotalPages}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#2E7D32] text-white disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Product Add/Edit Modal */}
      {showProdForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <form
            onSubmit={handleSaveProduct}
            className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-4 text-xs"
          >
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-lg font-black text-slate-900">
                {editingProdId ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button type="button" onClick={() => setShowProdForm(false)} className="text-slate-400 font-bold">
                ✕
              </button>
            </div>

            <div>
              <label className="font-bold text-slate-600 block mb-1">Title *</label>
              <input
                required
                value={prodForm.title}
                onChange={(e) => setProdForm({ ...prodForm, title: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
              />
            </div>

            <div>
              <label className="font-bold text-slate-600 block mb-1">Description *</label>
              <textarea
                required
                rows={3}
                value={prodForm.description}
                onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-600 block mb-1">Price (PKR) *</label>
                <input
                  required
                  type="number"
                  min="1"
                  value={prodForm.price}
                  onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                />
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Stock Level *</label>
                <input
                  required
                  type="number"
                  min="0"
                  value={prodForm.stockLevel}
                  onChange={(e) => setProdForm({ ...prodForm, stockLevel: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-slate-600 block mb-1">Category *</label>
                <select
                  value={prodForm.category}
                  onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="font-bold text-slate-600 block mb-1">Brand / Unit</label>
                <input
                  value={prodForm.brand}
                  onChange={(e) => setProdForm({ ...prodForm, brand: e.target.value })}
                  placeholder="Brand"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-600 block mb-1">Image URL (or upload)</label>
              <input
                value={prodForm.images}
                onChange={(e) => setProdForm({ ...prodForm, images: e.target.value })}
                placeholder="https://..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 mb-2"
              />
              <input type="file" accept="image/*" onChange={handleProductImageUpload} className="text-[11px]" />
              {uploadingProdImg && <span className="text-[#2E7D32] font-bold ml-2">Uploading...</span>}
            </div>

            <label className="flex items-center space-x-2 font-bold text-slate-700">
              <input
                type="checkbox"
                checked={prodForm.isDeal}
                onChange={(e) => setProdForm({ ...prodForm, isDeal: e.target.checked })}
              />
              <span>Mark as On-Sale Deal</span>
            </label>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowProdForm(false)}
                className="flex-1 py-3 rounded-xl font-bold bg-slate-100 text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl font-black bg-[#2E7D32] text-white"
              >
                {editingProdId ? 'Update Product' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 3: MANAGE ORDERS */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Items</th>
                <th className="p-4">Total</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loadingOrders ? (
                <tr><td colSpan={6} className="p-8 text-center text-slate-400 font-bold">Loading orders...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={6} className="p-8 text-center text-slate-400">No orders yet.</td></tr>
              ) : (
                orders.map((o) => (
                  <tr key={o._id} className="hover:bg-slate-50/70">
                    <td className="p-4 font-mono text-[11px] text-slate-600">{o._id}</td>
                    <td className="p-4">
                      <p className="font-bold text-slate-900">{o.userId?.name || 'User'}</p>
                      <p className="text-[10px] text-slate-400">{o.userId?.email}</p>
                    </td>
                    <td className="p-4">{o.orderItems?.length || 0}</td>
                    <td className="p-4 font-black text-slate-900">Rs. {Number(o.totalPrice).toLocaleString()}</td>
                    <td className="p-4">
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${o.paymentStatus === 'Paid' ? 'bg-emerald-100 text-[#2E7D32]' : 'bg-amber-100 text-amber-800'}`}>
                        {o.paymentStatus}
                      </span>
                    </td>
                    <td className="p-4">
                      <select
                        value={o.status}
                        onChange={(e) => handleUpdateOrderStatus(o._id, e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 font-bold text-xs outline-none focus:border-[#2E7D32]"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 4: MANAGE USERS */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loadingUsers ? (
                <tr><td colSpan={4} className="p-8 text-center text-slate-400 font-bold">Loading users...</td></tr>
              ) : (
                users.map((u) => (
                  <tr key={u._id} className="hover:bg-slate-50/70">
                    <td className="p-4 font-bold text-slate-900">{u.name}</td>
                    <td className="p-4 text-slate-600">{u.email}</td>
                    <td className="p-4">
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${u.role === 'Admin' ? 'bg-purple-100 text-purple-800' : 'bg-emerald-100 text-[#2E7D32]'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 5: CUSTOM REQUESTS */}
      {activeTab === 'requests' && (
        loadingRequests ? (
          <div className="text-center py-16 text-xs font-bold text-slate-400">
            Loading custom requests...
          </div>
        ) : customRequests.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-xs text-slate-400">
            No custom measurement requests submitted yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {customRequests.map((r) => (
              <div key={r._id} className="bg-white rounded-3xl border border-slate-200 p-5 space-y-4 text-xs">
                <div className="flex gap-4">
                  <img
                    src={r.imageURL}
                    alt={r.title}
                    className="w-24 h-24 rounded-2xl object-cover bg-slate-50 border border-slate-100 shrink-0"
                  />
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-black text-slate-900 truncate">{r.title}</h4>
                      <span
                        className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full shrink-0 ${
                          r.status === 'Approved'
                            ? 'bg-emerald-100 text-[#2E7D32]'
                            : r.status === 'Rejected'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>
                    <p className="text-slate-600">{r.description}</p>
                    {r.measurementNotes && (
                      <p className="text-[11px] text-slate-400">Notes: {r.measurementNotes}</p>
                    )}
                    <p className="text-[10px] text-slate-400">
                      By: {r.userId?.name || 'Guest'} {r.userId?.email ? `(${r.userId.email})` : ''}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100">
                  <input
                    type="text"
                    placeholder="Admin notes / tailor feedback..."
                    value={notesDraft[r._id] ?? ''}
                    onChange={(e) => setNotesDraft((prev) => ({ ...prev, [r._id]: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs"
                  />
                  <div className="flex gap-2">
                    {REQUEST_STATUSES.map((st) => (
                      <button
                        key={st}
                        onClick={() => handleUpdateRequestStatus(r._id, st)}
                        className={`flex-1 py-2 rounded-xl text-[11px] font-black transition ${
                          st === 'Approved'
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            : st === 'Rejected'
                            ? 'bg-red-600 hover:bg-red-700 text-white'
                            : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
