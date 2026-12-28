import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  setSessionBudget as setReduxBudget,
  updateBudgetStatus as updateReduxBudgetStatus,
  resetBudget as resetReduxBudget,
} from '../redux/budgetSlice';
import api, {
  TOKEN_STORAGE_KEY,
  USER_STORAGE_KEY,
  SESSION_STORAGE_KEY,
  getOrCreateGuestSessionId,
  normalizeProduct,
  normalizeCartItem,
} from '../utils/api';

const StoreContext = createContext();

const PAGE_TO_PATH = {
  home: '/',
  shop: '/shop',
  cart: '/cart',
  checkout: '/checkout',
  about: '/about',
  contact: '/contact',
  login: '/login',
  register: '/register',
  profile: '/profile',
  'custom-request': '/custom-request',
  admin: '/admin',
};

const getPageFromPath = (pathname) => {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/shop')) return 'shop';
  if (pathname.startsWith('/product/')) return 'product-details';
  if (pathname.startsWith('/cart')) return 'cart';
  if (pathname.startsWith('/checkout')) return 'checkout';
  if (pathname.startsWith('/login')) return 'login';
  if (pathname.startsWith('/register')) return 'register';
  if (pathname.startsWith('/profile')) return 'profile';
  if (pathname.startsWith('/custom-request')) return 'custom-request';
  if (pathname.startsWith('/admin')) return 'admin';
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/contact')) return 'contact';
  return 'home';
};

const ALERT_COLOR_BY_STATUS = {
  EXCEEDED: 'bg-red-50 border-red-300 text-red-800',
  CRITICAL_WARNING: 'bg-rose-50 border-rose-300 text-rose-800',
  WARNING_75: 'bg-amber-50 border-amber-300 text-amber-900',
  WARNING_50: 'bg-yellow-50 border-yellow-300 text-yellow-900',
  WITHIN_LIMIT: 'bg-emerald-50 border-emerald-300 text-emerald-800',
  No_Budget_Set: 'bg-slate-50 border-slate-200 text-slate-600',
};

export const StoreProvider = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  // Auth State
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem(TOKEN_STORAGE_KEY) || null;
    } catch {
      return null;
    }
  });
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authLoading, setAuthLoading] = useState(Boolean(token));

  // Catalog & UI Navigation State
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);

  // Live Budget & Guardrail State
  const [sessionBudget, setSessionBudgetState] = useState(0);
  const [alertThreshold, setAlertThreshold] = useState(75);
  const [guardrail, setGuardrail] = useState({
    status: 'No_Budget_Set',
    usagePercentage: 0,
    remainingBalance: 0,
    overrunAmount: 0,
    thresholdAlerts: {
      reached50: false,
      reached75: false,
      reached90: false,
      reachedCustomThreshold: false,
      exceeded100: false,
    },
    triggeredThresholds: [],
    alertMessage: 'No active session budget set. Set a budget to enable real-time guardrails.',
    recommendations: [],
  });
  const [guardrailBlock, setGuardrailBlock] = useState(null);

  // Live Cart & Wishlist State (starts empty; hydrated from MongoDB when logged in)
  const [cart, setCart] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('budgetmart_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Toast feedback banner
  const [toast, setToast] = useState(null);
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((curr) => (curr?.message === message ? null : curr));
    }, 3500);
  }, []);

  const currentPage = useMemo(() => getPageFromPath(location.pathname), [location.pathname]);
  const isAuthenticated = Boolean(token && user);
  const isAdmin = Boolean(isAuthenticated && user?.role === 'Admin');

  const cartTotal = useMemo(
    () =>
      Number(
        cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0).toFixed(2)
      ),
    [cart]
  );

  const remainingBudget = useMemo(
    () => (sessionBudget > 0 ? Number((sessionBudget - cartTotal).toFixed(2)) : 0),
    [sessionBudget, cartTotal]
  );

  const budgetUsagePercent = useMemo(
    () => (sessionBudget > 0 ? Number(((cartTotal / sessionBudget) * 100).toFixed(2)) : 0),
    [sessionBudget, cartTotal]
  );

  const applyGuardrailData = useCallback(
    (data) => {
      if (!data) return;
      const status = data.status || 'No_Budget_Set';
      const normalized = {
        status,
        usagePercentage: data.usagePercentage ?? 0,
        remainingBalance: data.remainingBalance ?? 0,
        overrunAmount: data.overrunAmount ?? 0,
        thresholdAlerts: data.thresholdAlerts || {
          reached50: false,
          reached75: false,
          reached90: false,
          reachedCustomThreshold: false,
          exceeded100: false,
        },
        triggeredThresholds: data.triggeredThresholds || [],
        alertMessage: data.alertMessage || data.message || '',
        recommendations: (data.recommendations || []).map(normalizeProduct),
      };
      setGuardrail(normalized);
      dispatch(
        updateReduxBudgetStatus({
          status: normalized.status,
          alertMessage: normalized.alertMessage,
          remainingBalance: normalized.remainingBalance,
          usagePercentage: normalized.usagePercentage,
          recommendations: normalized.recommendations,
        })
      );
    },
    [dispatch]
  );

  const checkGuardrailLive = useCallback(
    async (totalOverride, budgetOverride, category) => {
      const total = totalOverride !== undefined ? Number(totalOverride) : cartTotal;
      const budget = budgetOverride !== undefined ? Number(budgetOverride) : sessionBudget;
      try {
        const res = await api.post('/budget/check-guardrail', {
          cartTotal: total,
          sessionBudget: budget,
          alertThreshold,
          ...(category ? { category } : {}),
        });
        applyGuardrailData(res.data);
        return res.data;
      } catch (_err) {
        return null;
      }
    },
    [cartTotal, sessionBudget, alertThreshold, applyGuardrailData]
  );

  const refreshBudget = useCallback(async () => {
    try {
      const res = await api.get('/budget/current');
      if (res.data?.hasActiveBudget && res.data?.budget) {
        const b = res.data.budget;
        setSessionBudgetState(b.initialBudget);
        setAlertThreshold(b.alertThreshold || 75);
        dispatch(setReduxBudget(b.initialBudget));
        if (b.sessionId) {
          localStorage.setItem(SESSION_STORAGE_KEY, b.sessionId);
        }
        applyGuardrailData(res.data.guardrail);
      } else {
        setSessionBudgetState(0);
        dispatch(resetReduxBudget());
        applyGuardrailData({
          status: 'No_Budget_Set',
          alertMessage: 'No active session budget set. Set a budget to enable real-time guardrails.',
        });
      }
      return res.data;
    } catch (_err) {
      return null;
    }
  }, [dispatch, applyGuardrailData]);

  const refreshCart = useCallback(async () => {
    const activeToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!activeToken) return null;
    setCartLoading(true);
    try {
      const res = await api.get('/cart');
      const items = (res.data?.cart?.items || []).map(normalizeCartItem);
      setCart(items);
      if (res.data?.sessionBudget > 0) {
        setSessionBudgetState(res.data.sessionBudget);
        dispatch(setReduxBudget(res.data.sessionBudget));
      }
      if (res.data?.budgetStatus) {
        applyGuardrailData(res.data.budgetStatus);
      }
      return res.data;
    } catch (_err) {
      return null;
    } finally {
      setCartLoading(false);
    }
  }, [dispatch, applyGuardrailData]);

  // Clear auth state cleanly
  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    setToken(null);
    setUser(null);
    setCart([]);
    setGuardrailBlock(null);
    showToast('Signed out successfully', 'info');
    navigate('/');
  }, [navigate, showToast]);

  // Listen for 401 unauthorized events from Axios interceptor
  useEffect(() => {
    const handleUnauthorized = () => {
      if (localStorage.getItem(TOKEN_STORAGE_KEY)) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(USER_STORAGE_KEY);
        setToken(null);
        setUser(null);
        setCart([]);
        showToast('Your session expired. Please sign in again.', 'error');
        navigate('/login');
      }
    };
    window.addEventListener('budgetmart:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('budgetmart:unauthorized', handleUnauthorized);
  }, [navigate, showToast]);

  // Verify token on initial mount & load live budget + cart
  useEffect(() => {
    getOrCreateGuestSessionId();
    let mounted = true;
    const bootstrap = async () => {
      const savedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
      if (savedToken) {
        setAuthLoading(true);
        try {
          const profRes = await api.get('/users/profile');
          if (mounted && profRes.data?.user) {
            setUser(profRes.data.user);
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(profRes.data.user));
          }
          await Promise.all([refreshBudget(), refreshCart()]);
        } catch {
          if (mounted) {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
            localStorage.removeItem(USER_STORAGE_KEY);
            setToken(null);
            setUser(null);
          }
        } finally {
          if (mounted) setAuthLoading(false);
        }
      } else {
        setAuthLoading(false);
        await refreshBudget();
      }
    };
    bootstrap();
    return () => {
      mounted = false;
    };
  }, [refreshBudget, refreshCart]);

  // Persist wishlist locally
  useEffect(() => {
    try {
      localStorage.setItem('budgetmart_wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  // Auth Actions
  const login = async (email, password) => {
    const res = await api.post('/users/login', { email, password });
    const { token: newToken, user: loggedInUser } = res.data;
    localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(loggedInUser));
    setToken(newToken);
    setUser(loggedInUser);
    await Promise.all([refreshBudget(), refreshCart()]);
    showToast(`Welcome back, ${loggedInUser.name}!`);
    return loggedInUser;
  };

  const register = async (name, email, password) => {
    const res = await api.post('/users/register', { name, email, password });
    const { token: newToken, user: createdUser } = res.data;
    localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(createdUser));
    setToken(newToken);
    setUser(createdUser);
    await Promise.all([refreshBudget(), refreshCart()]);
    showToast(`Account created! Welcome, ${createdUser.name}!`);
    return createdUser;
  };

  // Budget Setup Action (POST /api/budget/set)
  const setSessionBudget = async (amount, threshold = alertThreshold) => {
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      throw new Error('Budget amount must be greater than 0.');
    }
    const payload = {
      initialBudget: numericAmount,
      alertThreshold: Number(threshold) || 75,
      sessionId: getOrCreateGuestSessionId(),
      ...(isAuthenticated ? {} : { cartTotal }),
    };
    const res = await api.post('/budget/set', payload);
    const savedBudget = res.data?.budget;
    if (savedBudget) {
      setSessionBudgetState(savedBudget.initialBudget);
      setAlertThreshold(savedBudget.alertThreshold || 75);
      dispatch(setReduxBudget(savedBudget.initialBudget));
      if (savedBudget.sessionId) {
        localStorage.setItem(SESSION_STORAGE_KEY, savedBudget.sessionId);
      }
    }
    if (res.data?.guardrail) {
      applyGuardrailData(res.data.guardrail);
    }
    showToast(`Session budget set to Rs. ${numericAmount.toLocaleString()}`);
    return res.data;
  };

  // Live Cart Operations with Real-Time Hard-Cap Guardrail
  const addToCart = async (product, quantity = 1) => {
    const normalized = normalizeProduct(product);
    if (!normalized?._id) return { ok: false };

    if (isAuthenticated) {
      try {
        const res = await api.post('/cart/add', {
          productId: normalized._id,
          quantity,
          size: normalized.size?.[0] || '',
          color: normalized.color?.[0] || '',
        });
        const items = (res.data?.cart?.items || []).map(normalizeCartItem);
        setCart(items);
        if (res.data?.budgetStatus) {
          applyGuardrailData(res.data.budgetStatus);
        }
        showToast(`${normalized.title} added to cart`);
        return { ok: true, blocked: false, data: res.data };
      } catch (err) {
        const data = err?.response?.data;
        if (err?.response?.status === 400 && data?.blocked) {
          const recs = (data.recommendations || []).map(normalizeProduct);
          setGuardrailBlock({
            ...data,
            attemptedProduct: normalized,
            recommendations: recs,
          });
          // Do NOT overwrite live cart guardrail state — the addition was blocked!
          return { ok: false, blocked: true, data };
        }
        showToast(data?.message || 'Could not add item to cart', 'error');
        return { ok: false, blocked: false, error: data?.message };
      }
    }

    // Guest mode: still verify against live backend /api/budget/check-guardrail before adding
    const projectedTotal = Number((cartTotal + Number(normalized.price) * quantity).toFixed(2));
    if (sessionBudget > 0) {
      let check = null;
      try {
        const res = await api.post('/budget/check-guardrail', {
          cartTotal: projectedTotal,
          sessionBudget,
          alertThreshold,
          category: normalized.category,
        });
        check = res.data;
      } catch {}
      if (check?.status === 'EXCEEDED') {
        const recs = (check.recommendations || []).map(normalizeProduct);
        setGuardrailBlock({
          blocked: true,
          status: 'EXCEEDED',
          message: `Budget Guardrail Blocked: Adding "${normalized.title}" exceeds your Rs. ${sessionBudget.toLocaleString()} limit by Rs. ${check.overrunAmount.toLocaleString()}.`,
          alertMessage: check.alertMessage,
          sessionBudget,
          currentCartTotal: cartTotal,
          projectedTotal,
          remainingBalance: check.remainingBalance,
          overrunAmount: check.overrunAmount,
          usagePercentage: check.usagePercentage,
          attemptedProduct: normalized,
          recommendations: recs,
        });
        return { ok: false, blocked: true, data: check };
      }
      if (check) applyGuardrailData(check);
    }

    setCart((prev) => {
      const existing = prev.find((item) => item._id === normalized._id);
      if (existing) {
        return prev.map((item) =>
          item._id === normalized._id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...normalized, productId: normalized._id, quantity }];
    });
    showToast(`${normalized.title} added to cart`);
    return { ok: true, blocked: false };
  };

  const updateQuantity = async (productId, delta) => {
    const existing = cart.find((item) => item._id === productId);
    if (!existing) return;
    const nextQty = existing.quantity + delta;

    if (isAuthenticated) {
      try {
        if (nextQty <= 0) {
          const res = await api.delete(`/cart/remove/${productId}`);
          setCart((res.data?.cart?.items || []).map(normalizeCartItem));
          if (res.data?.budgetStatus) applyGuardrailData(res.data.budgetStatus);
          return;
        }
        const res = await api.put('/cart/update', {
          productId,
          quantity: nextQty,
          size: existing.size || '',
          color: existing.color || '',
        });
        setCart((res.data?.cart?.items || []).map(normalizeCartItem));
        if (res.data?.budgetStatus) applyGuardrailData(res.data.budgetStatus);
      } catch (err) {
        const data = err?.response?.data;
        if (err?.response?.status === 400 && data?.blocked) {
          const recs = (data.recommendations || []).map(normalizeProduct);
          setGuardrailBlock({
            ...data,
            attemptedProduct: existing,
            recommendations: recs,
          });
          // Do NOT overwrite live cart guardrail state — the update was blocked!
        } else {
          showToast(data?.message || 'Failed to update quantity', 'error');
        }
      }
      return;
    }

    // Guest mode guardrail check when increasing quantity
    if (delta > 0 && sessionBudget > 0) {
      const projectedTotal = Number((cartTotal + Number(existing.price) * delta).toFixed(2));
      let check = null;
      try {
        const res = await api.post('/budget/check-guardrail', {
          cartTotal: projectedTotal,
          sessionBudget,
          alertThreshold,
          category: existing.category,
        });
        check = res.data;
      } catch {}
      if (check?.status === 'EXCEEDED') {
        const recs = (check.recommendations || []).map(normalizeProduct);
        setGuardrailBlock({
          blocked: true,
          status: 'EXCEEDED',
          message: `Budget Guardrail Blocked: Increasing "${existing.title}" exceeds your Rs. ${sessionBudget.toLocaleString()} limit by Rs. ${check.overrunAmount.toLocaleString()}.`,
          alertMessage: check.alertMessage,
          sessionBudget,
          currentCartTotal: cartTotal,
          projectedTotal,
          remainingBalance: check.remainingBalance,
          overrunAmount: check.overrunAmount,
          usagePercentage: check.usagePercentage,
          attemptedProduct: existing,
          recommendations: recs,
        });
        return;
      }
      if (check) applyGuardrailData(check);
    }

    const updatedCart = cart
      .map((item) => (item._id === productId ? (nextQty > 0 ? { ...item, quantity: nextQty } : null) : item))
      .filter(Boolean);
    setCart(updatedCart);
    if (sessionBudget > 0) {
      const nextTotal = updatedCart.reduce((sum, i) => sum + i.price * i.quantity, 0);
      checkGuardrailLive(nextTotal, sessionBudget);
    }
  };

  const removeFromCart = async (productId) => {
    if (isAuthenticated) {
      try {
        const res = await api.delete(`/cart/remove/${productId}`);
        setCart((res.data?.cart?.items || []).map(normalizeCartItem));
        if (res.data?.budgetStatus) applyGuardrailData(res.data.budgetStatus);
        showToast('Item removed from cart', 'info');
      } catch (err) {
        showToast(err?.response?.data?.message || 'Failed to remove item', 'error');
      }
      return;
    }
    const updatedCart = cart.filter((item) => item._id !== productId);
    setCart(updatedCart);
    if (sessionBudget > 0) {
      const nextTotal = updatedCart.reduce((sum, i) => sum + i.price * i.quantity, 0);
      checkGuardrailLive(nextTotal, sessionBudget);
    }
  };

  const clearCart = async () => {
    if (isAuthenticated && cart.length > 0) {
      try {
        await Promise.all(cart.map((item) => api.delete(`/cart/remove/${item._id}`).catch(() => {})));
        await refreshCart();
        return;
      } catch {
        // fall through
      }
    }
    setCart([]);
    if (sessionBudget > 0) {
      checkGuardrailLive(0, sessionBudget);
    }
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const budgetAlert = useMemo(() => {
    const color = ALERT_COLOR_BY_STATUS[guardrail.status] || ALERT_COLOR_BY_STATUS.No_Budget_Set;
    if (sessionBudget <= 0) {
      return {
        status: 'No_Budget_Set',
        color,
        message: 'No active session budget set. Click "Session Budget" to set a spending cap.',
        triggeredThresholds: [],
        recommendations: [],
      };
    }
    return {
      status: guardrail.status,
      color,
      message:
        guardrail.alertMessage ||
        `You're comfortably within your Rs. ${sessionBudget.toLocaleString()} budget.`,
      triggeredThresholds: guardrail.triggeredThresholds || [],
      thresholdAlerts: guardrail.thresholdAlerts || {},
      overrunAmount: guardrail.overrunAmount || 0,
      recommendations: guardrail.recommendations || [],
    };
  }, [guardrail, sessionBudget]);

  const navigateTo = (page, product = null, category = null) => {
    if (product) {
      setSelectedProduct(normalizeProduct(product));
      if (page === 'product-details' && product._id) {
        navigate(`/product/${product._id}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    if (category !== null && category !== undefined) {
      setSelectedCategory(category);
    } else if (page === 'shop' && !product) {
      setSelectedCategory('All');
    }
    navigate(PAGE_TO_PATH[page] || '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <StoreContext.Provider
      value={{
        // Auth
        user,
        token,
        authLoading,
        isAuthenticated,
        isAdmin,
        login,
        register,
        logout,
        // Budget & Guardrail
        sessionBudget,
        alertThreshold,
        setSessionBudget,
        refreshBudget,
        checkGuardrailLive,
        remainingBudget,
        budgetUsagePercent,
        budgetAlert,
        guardrail,
        guardrailBlock,
        clearGuardrailBlock: () => setGuardrailBlock(null),
        isBudgetModalOpen,
        setIsBudgetModalOpen,
        // Cart & Wishlist
        cart,
        cartTotal,
        cartLoading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        refreshCart,
        wishlist,
        toggleWishlist,
        // Navigation & UI
        currentPage,
        navigateTo,
        selectedProduct,
        setSelectedProduct,
        selectedCategory,
        setSelectedCategory,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
