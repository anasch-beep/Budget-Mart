import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import api from '../utils/api';

const ORDER_BADGE = {
  Pending: 'bg-slate-100 text-slate-700',
  Processing: 'bg-blue-100 text-blue-800',
  Shipped: 'bg-indigo-100 text-indigo-800',
  Delivered: 'bg-emerald-100 text-[#2E7D32]',
  Cancelled: 'bg-red-100 text-red-700',
  Returned: 'bg-amber-100 text-amber-800',
};

const REQUEST_BADGE = {
  Pending: 'bg-amber-100 text-amber-800',
  Approved: 'bg-emerald-100 text-[#2E7D32]',
  Rejected: 'bg-red-100 text-red-700',
};

export default function ProfilePage() {
  const { user, isAdmin, logout, sessionBudget, remainingBudget } = useStore();
  const [orders, setOrders] = useState([]);
  const [customRequests, setCustomRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => {
    let active = true;
    const loadProfileData = async () => {
      setLoading(true);
      try {
        const [ordersRes, reqRes] = await Promise.all([
          api.get('/orders/my-orders'),
          api.get('/custom-request/my-requests'),
        ]);
        if (!active) return;
        setOrders(ordersRes.data?.orders || []);
        setCustomRequests(reqRes.data?.customRequests || []);
      } catch (_err) {
        // Leave empty arrays if fetch fails
      } finally {
        if (active) setLoading(false);
      }
    };
    loadProfileData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 pb-24 space-y-8">
      {/* User Summary Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-[#2E7D32] text-white flex items-center justify-center text-2xl font-black">
            {(user?.name || 'U').charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-black text-slate-900">{user?.name}</h1>
              <span
                className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                  isAdmin ? 'bg-purple-100 text-purple-800' : 'bg-emerald-100 text-[#2E7D32]'
                }`}
              >
                {user?.role}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{user?.email}</p>
            <p className="text-[11px] text-slate-400 mt-1">
              Active Budget: <b className="text-slate-700">Rs. {sessionBudget.toLocaleString()}</b> ·
              Remaining: <b className="text-[#2E7D32]">Rs. {remainingBudget.toLocaleString()}</b>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {isAdmin && (
            <Link
              to="/admin"
              className="px-4 py-2.5 rounded-2xl text-xs font-black bg-slate-900 hover:bg-slate-800 text-white transition"
            >
              Open Admin Dashboard →
            </Link>
          )}
          <button
            onClick={logout}
            className="px-4 py-2.5 rounded-2xl text-xs font-bold bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 transition"
          >
            Sign Out
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-5 py-3 text-xs font-black border-b-2 transition ${
            activeTab === 'orders'
              ? 'border-[#2E7D32] text-[#2E7D32]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          My Orders ({orders.length})
        </button>
        <button
          onClick={() => setActiveTab('requests')}
          className={`px-5 py-3 text-xs font-black border-b-2 transition ${
            activeTab === 'requests'
              ? 'border-[#2E7D32] text-[#2E7D32]'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Custom Size Requests ({customRequests.length})
        </button>
      </div>

      {loading ? (
        <div className="text-center py-16 text-xs font-bold text-slate-400">
          Loading your account history...
        </div>
      ) : activeTab === 'orders' ? (
        orders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
            <span className="text-4xl">📦</span>
            <h3 className="text-sm font-black text-slate-800">No orders placed yet</h3>
            <p className="text-xs text-slate-400">
              Start shopping within your session budget and your orders will appear here.
            </p>
            <Link
              to="/shop"
              className="inline-block bg-[#2E7D32] text-white font-black text-xs px-5 py-2.5 rounded-xl mt-2"
            >
              Explore Catalog →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <p className="text-[11px] font-bold text-slate-400">Order ID: {order._id}</p>
                    <p className="text-xs text-slate-600">
                      Placed on {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${
                        ORDER_BADGE[order.status] || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {order.status}
                    </span>
                    <span
                      className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${
                        order.paymentStatus === 'Paid'
                          ? 'bg-emerald-100 text-[#2E7D32]'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {order.paymentStatus}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  {(order.orderItems || []).map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs gap-3">
                      <div className="flex items-center space-x-3">
                        {item.productId?.images?.[0] && (
                          <img
                            src={item.productId.images[0]}
                            alt={item.productId.title || 'Item'}
                            className="w-10 h-10 rounded-lg object-contain bg-white border border-slate-100 p-0.5"
                          />
                        )}
                        <span className="font-semibold text-slate-800">
                          {item.productId?.title || 'Product'} × {item.quantity}
                        </span>
                      </div>
                      <span className="font-bold text-slate-900">
                        Rs. {(Number(item.priceAtPurchase) * Number(item.quantity)).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap justify-between items-center pt-3 border-t border-slate-100 text-xs">
                  <span className="text-slate-500">
                    Ship to: {order.shippingAddress?.address}, {order.shippingAddress?.city} (
                    {order.shippingAddress?.postalCode})
                  </span>
                  <span className="text-sm font-black text-slate-900">
                    Total: Rs. {Number(order.totalPrice).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )
      ) : customRequests.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3">
          <span className="text-4xl">📏</span>
          <h3 className="text-sm font-black text-slate-800">No custom measurement requests yet</h3>
          <Link
            to="/custom-request"
            className="inline-block bg-[#2E7D32] text-white font-black text-xs px-5 py-2.5 rounded-xl mt-2"
          >
            Submit Custom Request →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {customRequests.map((reqItem) => (
            <div
              key={reqItem._id}
              className="bg-white rounded-3xl border border-slate-200/80 p-5 flex gap-4"
            >
              <img
                src={reqItem.imageURL}
                alt={reqItem.title}
                className="w-24 h-24 rounded-2xl object-cover bg-slate-50 border border-slate-100 shrink-0"
              />
              <div className="space-y-1.5 text-xs flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-black text-slate-900 truncate">{reqItem.title}</h4>
                  <span
                    className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full shrink-0 ${
                      REQUEST_BADGE[reqItem.status] || 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {reqItem.status}
                  </span>
                </div>
                <p className="text-slate-600 line-clamp-2">{reqItem.description}</p>
                {reqItem.measurementNotes && (
                  <p className="text-[11px] text-slate-400">Notes: {reqItem.measurementNotes}</p>
                )}
                {reqItem.adminNotes && (
                  <p className="text-[11px] font-bold text-[#2E7D32] bg-emerald-50 rounded-lg px-2 py-1">
                    Admin: {reqItem.adminNotes}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
