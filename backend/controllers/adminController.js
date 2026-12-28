const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');
const Order = require('../models/Order');
const CustomRequest = require('../models/CustomRequest');
const SessionBudget = require('../models/SessionBudget');

const VALID_ORDER_STATUSES = [
  'Pending',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
  'Returned',
];

const VALID_CUSTOM_REQUEST_STATUSES = ['Pending', 'Approved', 'Rejected'];

/**
 * @route   POST /api/admin/products
 * @access  Admin
 */
const createProduct = async (req, res, next) => {
  try {
    const {
      title,
      description,
      price,
      category,
      brand,
      gender,
      size,
      color,
      stockLevel,
      images,
      rating,
      soldQuantity,
    } = req.body;

    const product = await Product.create({
      title,
      description,
      price: Number(price),
      category,
      brand,
      gender,
      size: Array.isArray(size) ? size : size ? [size] : [],
      color: Array.isArray(color) ? color : color ? [color] : [],
      stockLevel: stockLevel !== undefined ? Number(stockLevel) : 0,
      images: Array.isArray(images) ? images : images ? [images] : [],
      rating: rating !== undefined ? Number(rating) : 0,
      soldQuantity: soldQuantity !== undefined ? Number(soldQuantity) : 0,
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   PUT /api/admin/products/:id
 * @access  Admin
 */
const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format',
      });
    }

    const allowedFields = [
      'title',
      'description',
      'price',
      'category',
      'brand',
      'gender',
      'size',
      'color',
      'stockLevel',
      'images',
      'rating',
      'soldQuantity',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (updates.price !== undefined) updates.price = Number(updates.price);
    if (updates.stockLevel !== undefined) updates.stockLevel = Number(updates.stockLevel);
    if (updates.rating !== undefined) updates.rating = Number(updates.rating);
    if (updates.soldQuantity !== undefined) updates.soldQuantity = Number(updates.soldQuantity);

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   DELETE /api/admin/products/:id
 * @access  Admin
 */
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format',
      });
    }

    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      deletedProductId: id,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/admin/users
 * @access  Admin
 */
const getAllUsers = async (_req, res, next) => {
  try {
    const users = await User.find({})
      .select('-passwordHash -__v')
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/admin/orders
 * @access  Admin
 */
const getAllOrders = async (_req, res, next) => {
  try {
    const orders = await Order.find({})
      .populate('userId', 'name email role')
      .populate('orderItems.productId', 'title price images category')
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
 * @route   PUT /api/admin/orders/:id/status
 * @access  Admin
 */
const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order ID format',
      });
    }

    if (!VALID_ORDER_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values: ${VALID_ORDER_STATUSES.join(', ')}`,
      });
    }

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )
      .populate('userId', 'name email role')
      .populate('orderItems.productId', 'title price images category');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: `Order status updated to "${status}"`,
      order,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/admin/custom-requests
 * @access  Admin
 */
const getAllCustomRequests = async (_req, res, next) => {
  try {
    const customRequests = await CustomRequest.find({})
      .populate('userId', 'name email role')
      .populate('productId', 'title price images category')
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: customRequests.length,
      customRequests,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   PUT /api/admin/custom-request/:id/status
 * @access  Admin
 */
const updateCustomRequestStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid custom request ID format',
      });
    }

    if (status && !VALID_CUSTOM_REQUEST_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values: ${VALID_CUSTOM_REQUEST_STATUSES.join(', ')}`,
      });
    }

    const updates = {};
    if (status) updates.status = status;
    if (adminNotes !== undefined) updates.adminNotes = String(adminNotes).trim();

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Provide at least status or adminNotes to update',
      });
    }

    const customRequest = await CustomRequest.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    })
      .populate('userId', 'name email role')
      .populate('productId', 'title price images category');

    if (!customRequest) {
      return res.status(404).json({
        success: false,
        message: 'Custom request not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Custom request updated successfully',
      customRequest,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/admin/dashboard-stats
 * @access  Admin
 */
const getDashboardStats = async (_req, res, next) => {
  try {
    const [
      revenueAgg,
      orderStatusAgg,
      totalProducts,
      lowStockProducts,
      outOfStockProducts,
      totalUsers,
      adminUsers,
      pendingCustomRequests,
      totalCustomRequests,
      budgetAgg,
    ] = await Promise.all([
      Order.aggregate([
        { $match: { paymentStatus: 'Paid', status: { $nin: ['Cancelled', 'Returned'] } } },
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: '$totalPrice' },
            paidOrdersCount: { $sum: 1 },
          },
        },
      ]),
      Order.aggregate([
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
          },
        },
      ]),
      Product.countDocuments({}),
      Product.countDocuments({ stockLevel: { $gt: 0, $lte: 10 } }),
      Product.countDocuments({ stockLevel: 0 }),
      User.countDocuments({}),
      User.countDocuments({ role: 'Admin' }),
      CustomRequest.countDocuments({ status: 'Pending' }),
      CustomRequest.countDocuments({}),
      SessionBudget.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: null,
            activeSessions: { $sum: 1 },
            exceededSessions: { $sum: { $cond: ['$isExceeded', 1, 0] } },
            averageInitialBudget: { $avg: '$initialBudget' },
            averageRemainingBudget: { $avg: '$remainingBudget' },
            totalAllocatedBudget: { $sum: '$initialBudget' },
          },
        },
      ]),
    ]);

    const revenueStats = revenueAgg[0] || { totalRevenue: 0, paidOrdersCount: 0 };
    const totalSalesCount = revenueStats.paidOrdersCount;
    const totalRevenue = Number((revenueStats.totalRevenue || 0).toFixed(2));

    const orderStatusBreakdown = {};
    for (const status of VALID_ORDER_STATUSES) {
      orderStatusBreakdown[status] = 0;
    }
    let totalOrders = 0;
    for (const row of orderStatusAgg) {
      orderStatusBreakdown[row._id] = row.count;
      totalOrders += row.count;
    }

    const budgetStats = budgetAgg[0] || {
      activeSessions: 0,
      exceededSessions: 0,
      averageInitialBudget: 0,
      averageRemainingBudget: 0,
      totalAllocatedBudget: 0,
    };

    return res.status(200).json({
      success: true,
      stats: {
        revenue: {
          totalRevenue,
          paidOrdersCount: totalSalesCount,
          averageOrderValue:
            totalSalesCount > 0 ? Number((totalRevenue / totalSalesCount).toFixed(2)) : 0,
        },
        orders: {
          totalOrders,
          statusBreakdown: orderStatusBreakdown,
        },
        products: {
          totalProducts,
          lowStockProducts,
          outOfStockProducts,
        },
        users: {
          totalUsers,
          customerCount: Math.max(0, totalUsers - adminUsers),
          adminCount: adminUsers,
        },
        customRequests: {
          totalCustomRequests,
          pendingCustomRequests,
        },
        budgetSessions: {
          activeSessions: budgetStats.activeSessions,
          exceededSessions: budgetStats.exceededSessions,
          totalAllocatedBudget: Number((budgetStats.totalAllocatedBudget || 0).toFixed(2)),
          averageInitialBudget: Number((budgetStats.averageInitialBudget || 0).toFixed(2)),
          averageRemainingBudget: Number((budgetStats.averageRemainingBudget || 0).toFixed(2)),
        },
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllUsers,
  getAllOrders,
  updateOrderStatus,
  getAllCustomRequests,
  updateCustomRequestStatus,
  getDashboardStats,
};
