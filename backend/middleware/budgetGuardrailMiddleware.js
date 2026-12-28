const mongoose = require('mongoose');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const SessionBudget = require('../models/SessionBudget');
const { evaluateBudgetStatus, findBudgetAlternatives } = require('../utils/budgetUtils');

/**
 * Hard-cap real-time budget guardrail middleware for cart mutations
 * (POST /api/cart/add and PUT /api/cart/update).
 * Blocks over-budget additions/increases and returns lower-cost product suggestions.
 */
const budgetGuardrailMiddleware = async (req, res, next) => {
  try {
    const { productId, quantity, size = '', color = '' } = req.body;

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: 'A valid productId is required',
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    req.targetProduct = product;

    const isUpdate = req.method === 'PUT';
    const parsedQuantity = quantity === undefined ? (isUpdate ? NaN : 1) : Number(quantity);

    if (!Number.isFinite(parsedQuantity)) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a valid number',
      });
    }

    if (!isUpdate && parsedQuantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity to add must be at least 1',
      });
    }

    const cart = await Cart.findOne({ userId: req.user._id });
    const currentCartTotal = cart ? Number(cart.totalPrice || 0) : 0;

    let projectedTotal = currentCartTotal;

    if (isUpdate) {
      if (!cart || !cart.items.length) {
        return res.status(404).json({
          success: false,
          message: 'Cart is empty or item not found in cart',
        });
      }

      const normalizedSize = String(size || '').trim();
      const normalizedColor = String(color || '').trim();

      const itemIndex = cart.items.findIndex((item) => {
        const sameProduct = String(item.productId) === String(product._id);
        if (!sameProduct) return false;
        if (normalizedSize && item.size !== normalizedSize) return false;
        if (normalizedColor && item.color !== normalizedColor) return false;
        return true;
      });

      if (itemIndex === -1) {
        return res.status(404).json({
          success: false,
          message: 'Cart item not found',
        });
      }

      const existingItem = cart.items[itemIndex];
      const existingSubtotal = Number(existingItem.priceAtPurchase) * Number(existingItem.quantity);

      if (parsedQuantity <= 0) {
        projectedTotal = Math.max(0, Number((currentCartTotal - existingSubtotal).toFixed(2)));
      } else {
        const nextSubtotal = Number(existingItem.priceAtPurchase) * parsedQuantity;
        projectedTotal = Number((currentCartTotal - existingSubtotal + nextSubtotal).toFixed(2));
      }
    } else {
      projectedTotal = Number((currentCartTotal + Number(product.price) * parsedQuantity).toFixed(2));
    }

    req.projectedCartTotal = projectedTotal;

    const activeBudget = await SessionBudget.findOne({
      userId: req.user._id,
      isActive: true,
    }).sort({ updatedAt: -1 });

    if (!activeBudget || activeBudget.initialBudget <= 0) {
      req.activeBudget = null;
      req.budgetGuardrail = {
        status: 'No_Budget_Set',
        message: 'No active session budget set.',
        alertMessage: 'No active session budget set.',
      };
      return next();
    }

    const evaluation = evaluateBudgetStatus({
      cartTotal: projectedTotal,
      sessionBudget: activeBudget.initialBudget,
      alertThreshold: activeBudget.alertThreshold,
    });

    // Never block removals or quantity decreases that reduce the cart total
    const isIncreasingTotal = projectedTotal > currentCartTotal;

    if (evaluation.status === 'EXCEEDED' && (!isUpdate || isIncreasingTotal)) {
      const availableHeadroom = Math.max(0, activeBudget.initialBudget - currentCartTotal);
      const maxRecommendedPrice =
        availableHeadroom > 0 ? availableHeadroom : Math.max(0, Number(product.price) - 1);

      const recommendations = await findBudgetAlternatives({
        maxPrice: maxRecommendedPrice,
        category: product.category,
        excludeProductId: product._id,
        limit: 5,
      });

      return res.status(400).json({
        success: false,
        blocked: true,
        status: 'EXCEEDED',
        message: `Budget Guardrail Blocked: This change exceeds your budget of Rs. ${activeBudget.initialBudget.toLocaleString()} by Rs. ${evaluation.overrunAmount.toLocaleString()}.`,
        alertMessage: evaluation.alertMessage,
        sessionBudget: activeBudget.initialBudget,
        currentCartTotal,
        projectedTotal,
        remainingBalance: evaluation.remainingBalance,
        overrunAmount: evaluation.overrunAmount,
        usagePercentage: evaluation.usagePercentage,
        thresholdAlerts: evaluation.thresholdAlerts,
        triggeredThresholds: evaluation.triggeredThresholds,
        recommendations,
      });
    }

    req.activeBudget = activeBudget;
    req.budgetGuardrail = evaluation;
    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = budgetGuardrailMiddleware;
