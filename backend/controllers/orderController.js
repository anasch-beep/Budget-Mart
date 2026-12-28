const mongoose = require('mongoose');
const Order = require('../models/Order');

/**
 * @route   GET /api/orders/my-orders
 * @access  Private
 */
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('orderItems.productId', 'title price images category brand')
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/orders/:id
 * @access  Private (owner or Admin only)
 */
const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order ID format',
      });
    }

    const order = await Order.findById(id)
      .populate('userId', 'name email role')
      .populate('orderItems.productId', 'title price images category brand')
      .lean();

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    const ownerId = order.userId && order.userId._id ? order.userId._id : order.userId;
    const isOwner = String(ownerId) === String(req.user._id);
    const isAdmin = req.user.role === 'Admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: You do not have permission to view this order',
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getMyOrders,
  getOrderById,
};
