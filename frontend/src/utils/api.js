import axios from 'axios';

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const TOKEN_STORAGE_KEY = 'budgetmart_token';
export const USER_STORAGE_KEY = 'budgetmart_user';
export const SESSION_STORAGE_KEY = 'budgetmart_session_id';

export function getOrCreateGuestSessionId() {
  try {
    let sessionId = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!sessionId) {
      const rand =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      sessionId = `guest-${rand}`;
      localStorage.setItem(SESSION_STORAGE_KEY, sessionId);
    }
    return sessionId;
  } catch {
    return null;
  }
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

// Request interceptor: attach JWT Bearer token & guest sessionId
api.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem(TOKEN_STORAGE_KEY);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      const sessionId = getOrCreateGuestSessionId();
      if (sessionId) {
        config.headers['x-session-id'] = sessionId;
      }
    } catch {
      // Ignore storage access issues
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: broadcast 401 unauthorized events (except auth form endpoints)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const reqUrl = error?.config?.url || '';
    const isAuthForm =
      reqUrl.includes('/users/login') || reqUrl.includes('/users/register');

    if (status === 401 && !isAuthForm) {
      window.dispatchEvent(new Event('budgetmart:unauthorized'));
    }
    return Promise.reject(error);
  }
);

/**
 * Normalizes a MongoDB Product document for seamless rendering across all UI components.
 */
export function normalizeProduct(p) {
  if (!p) return null;
  return {
    ...p,
    image: (Array.isArray(p.images) && p.images[0]) || p.image || '',
    unit: p.unit || (Array.isArray(p.size) && p.size[0]) || 'Standard Pack',
    reviews:
      p.reviews ?? Math.max(15, Math.round((Number(p.soldQuantity) || 60) * 0.35)),
  };
}

/**
 * Normalizes a populated MongoDB Cart item into the UI shape expected by Cart/Navbar/Checkout.
 */
export function normalizeCartItem(item) {
  const prod = item?.productId && typeof item.productId === 'object' ? item.productId : null;
  const id = prod?._id || item?.productId;
  return {
    _id: id,
    productId: id,
    title: prod?.title || item?.title || 'Product',
    category: prod?.category || item?.category || '',
    brand: prod?.brand || '',
    unit: prod?.unit || prod?.size?.[0] || item?.size || 'Standard Pack',
    price: Number(item?.priceAtPurchase ?? prod?.price ?? 0),
    quantity: Number(item?.quantity || 1),
    size: item?.size || '',
    color: item?.color || '',
    stockLevel: prod?.stockLevel ?? 99,
    image: (Array.isArray(prod?.images) && prod.images[0]) || prod?.image || '',
  };
}

export default api;
