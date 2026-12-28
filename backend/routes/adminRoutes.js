const express = require('express');
const {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllUsers,
  getAllOrders,
  updateOrderStatus,
  getAllCustomRequests,
  updateCustomRequestStatus,
  getDashboardStats,
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// All admin routes require authenticated Administrator privileges
router.use(protect, adminOnly);

// Product CRUD
router.post('/products', createProduct);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

// Users
router.get('/users', getAllUsers);

// Orders
router.get('/orders', getAllOrders);
router.put('/orders/:id/status', updateOrderStatus);

// Custom Measurement Requests
router.get('/custom-requests', getAllCustomRequests);
router.put('/custom-request/:id/status', updateCustomRequestStatus);
router.put('/custom-requests/:id/status', updateCustomRequestStatus);

// Dashboard Metrics
router.get('/dashboard-stats', getDashboardStats);

module.exports = router;
