import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import api from '../utils/api';

export default function CheckoutPage() {
  const {
    user,
    cart,
    cartTotal,
    sessionBudget,
    remainingBudget,
    budgetUsagePercent,
    refreshCart,
    refreshBudget,
    showToast,
  } = useStore();

  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || '',
    phone: '',
    address: '',
    city: 'Lahore',
    postalCode: '54000',
    country: 'Pakistan',
  });

  const [paypalTx, setPaypalTx] = useState(null);
  const [initiating, setInitiating] = useState(false);
  const [finalizing, setFinalizing] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleChange = (e) => {
    setShippingAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleInitiatePayPal = async (e) => {
    e.preventDefault();
    setError('');
    if (!shippingAddress.address.trim() || !shippingAddress.city.trim() || !shippingAddress.postalCode.trim()) {
      setError('Please complete address, city, and postal code.');
      return;
    }
    setInitiating(true);
    try {
      const res = await api.post('/checkout/create-paypal-transaction', { currency: 'USD' });
      setPaypalTx(res.data);
      showToast(
        res.data?.mode === 'mock'
          ? 'Mock PayPal session created (dev mode)'
          : 'PayPal order session created'
      );
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not initiate PayPal transaction.');
    } finally {
      setInitiating(false);
    }
  };

  const handleFinalizeOrder = async () => {
    setError('');
    setFinalizing(true);
    try {
      const res = await api.post('/checkout/finalize', {
        paypalOrderId: paypalTx?.orderID,
        shippingAddress,
        paymentMethod: 'PayPal',
        mockApproved: true,
      });
      setConfirmedOrder(res.data?.order);
      await Promise.all([refreshCart(), refreshBudget()]);
      showToast('Order finalized & stock updated!');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to finalize order.');
    } finally {
      setFinalizing(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4">
        <div className="bg-white rounded-3xl border border-emerald-200 p-8 shadow-xl text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#2E7D32] flex items-center justify-center text-3xl mx-auto">
            ✓
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#2E7D32]">
              Payment {confirmedOrder.paymentStatus} · Order {confirmedOrder.status}
            </span>
            <h2 className="text-2xl font-black text-slate-900 mt-1">Order Confirmed!</h2>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Your order <b>{confirmedOrder._id}</b> was processed successfully, product stock was deducted in MongoDB, and your cart has been cleared.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-left text-xs space-y-2 border border-slate-100">
            {(confirmedOrder.orderItems || []).map((item, idx) => (
              <div key={idx} className="flex justify-between text-slate-700">
                <span>
                  {item.productId?.title || 'Product'} × {item.quantity}
                </span>
                <span className="font-bold">
                  Rs. {(Number(item.priceAtPurchase) * Number(item.quantity)).toLocaleString()}
                </span>
              </div>
            ))}
            <div className="flex justify-between pt-2 border-t border-slate-200 font-black text-slate-900 text-sm">
              <span>Total Paid</span>
              <span>Rs. {Number(confirmedOrder.totalPrice).toLocaleString()}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/profile"
              className="flex-1 bg-[#2E7D32] hover:bg-[#256629] text-white font-black py-3 rounded-2xl text-xs"
            >
              View in My Orders
            </Link>
            <Link
              to="/shop"
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 rounded-2xl text-xs"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto py-24 px-4 text-center space-y-4">
        <span className="text-5xl block">🛍️</span>
        <h2 className="text-xl font-black text-slate-900">Your cart is empty</h2>
        <p className="text-xs text-slate-500">Add items within your budget before proceeding to checkout.</p>
        <Link to="/shop" className="inline-block bg-[#2E7D32] text-white font-black text-xs px-6 py-3 rounded-2xl">
          Browse Catalog →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 pb-24">
      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8">
        Live PayPal Checkout & Budget Audit
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form */}
        <form
          onSubmit={handleInitiatePayPal}
          className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-6"
        >
          <h3 className="text-base font-black text-slate-900">1. Delivery Address</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-bold text-slate-600 block mb-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                required
                value={shippingAddress.fullName}
                onChange={handleChange}
                placeholder="Ayesha Tariq"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Phone Number</label>
              <input
                type="text"
                name="phone"
                required
                value={shippingAddress.phone}
                onChange={handleChange}
                placeholder="0300-1234567"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="font-bold text-slate-600 block mb-1">Street Address *</label>
              <input
                type="text"
                name="address"
                required
                value={shippingAddress.address}
                onChange={handleChange}
                placeholder="House 42, Block B, Gulberg III"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">City *</label>
              <input
                type="text"
                name="city"
                required
                value={shippingAddress.city}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
              />
            </div>
            <div>
              <label className="font-bold text-slate-600 block mb-1">Postal Code *</label>
              <input
                type="text"
                name="postalCode"
                required
                value={shippingAddress.postalCode}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
              />
            </div>
          </div>

          <h3 className="text-base font-black text-slate-900 pt-4 border-t border-slate-100">
            2. PayPal Payment Transaction
          </h3>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          {!paypalTx ? (
            <button
              type="submit"
              disabled={initiating}
              className="w-full bg-[#0070BA] hover:bg-[#005EA6] disabled:opacity-60 text-white font-black py-4 rounded-2xl text-xs uppercase tracking-wider transition shadow-lg"
            >
              {initiating
                ? 'Creating PayPal Order...'
                : `Initiate PayPal Transaction (Rs. ${cartTotal.toLocaleString()})`}
            </button>
          ) : (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-xs space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-black text-blue-900 uppercase">
                    PayPal Session Ready ({paypalTx.mode === 'mock' ? 'Dev Mock Mode' : 'Live Sandbox'})
                  </span>
                  <span className="text-[10px] font-black bg-blue-200 text-blue-900 px-2 py-0.5 rounded-full">
                    {paypalTx.status}
                  </span>
                </div>
                <p className="text-blue-800 font-mono text-[11px]">Order ID: {paypalTx.orderID}</p>
                {paypalTx.message && <p className="text-blue-700 text-[11px]">{paypalTx.message}</p>}
              </div>

              <button
                type="button"
                onClick={handleFinalizeOrder}
                disabled={finalizing}
                className="w-full bg-[#2E7D32] hover:bg-[#256629] disabled:opacity-60 text-white font-black py-4 rounded-2xl text-xs uppercase tracking-wider transition shadow-lg shadow-emerald-900/15"
              >
                {finalizing
                  ? 'Finalizing Order & Updating Stock...'
                  : 'Approve Payment & Finalize Order →'}
              </button>
            </div>
          )}
        </form>

        {/* Right Audit */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-6">
          <h3 className="text-base font-black text-slate-900">Order & Budget Audit</h3>

          <div className="space-y-3 text-xs">
            {cart.map((item) => (
              <div key={item._id} className="flex justify-between items-center text-slate-600 gap-2">
                <span className="truncate">
                  {item.title} × {item.quantity}
                </span>
                <span className="font-bold text-slate-900 shrink-0">
                  Rs. {(Number(item.price) * Number(item.quantity)).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
            <div className="flex justify-between font-bold">
              <span>Shopping Budget</span>
              <span>
                {sessionBudget > 0 ? `Rs. ${sessionBudget.toLocaleString()}` : 'Not Set'}
              </span>
            </div>
            <div className="flex justify-between font-bold text-[#2E7D32]">
              <span>Cart Total</span>
              <span>Rs. {cartTotal.toLocaleString()}</span>
            </div>
            {sessionBudget > 0 && (
              <div className="flex justify-between font-black text-sm">
                <span>Remaining Cushion</span>
                <span className={remainingBudget < 0 ? 'text-red-600' : 'text-slate-900'}>
                  Rs. {remainingBudget.toLocaleString()} ({Math.round(budgetUsagePercent)}% Used)
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
