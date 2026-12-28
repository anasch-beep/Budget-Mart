const mongoose = require('mongoose');
const Cart = require('../models/Cart');
const SessionBudget = require('../models/SessionBudget');
const { evaluateBudgetStatus } = require('../utils/budgetUtils');

const populateCart = (cartQuery) =>
  cartQuery.populate('items.productId', 'title price category brand gender size color images stockLevel rating');

const syncUserBudgetWithCart = async (userId, cartTotal) => {
  const activeBudget = await SessionBudget.findOne({ userId, isActive: true }).sort({
    updatedAt: -1,
  });

  if (!activeBudget || activeBudget.initialBudget <= 0) {
    return {
      budget: null,
      guardrail: {
        status: 'No_Budget_Set',
        message: 'No active session budget set.',
      },
    };
  }

  activeBudget.remainingBudget = Number((activeBudget.initialBudget - cartTotal).toFixed(2));
  activeBudget.isExceeded = cartTotal > activeBudget.initialBudget;
  await activeBudget.save();

  const guardrail = evaluateBudgetStatus({
    cartTotal,
    sessionBudget: activeBudget.initialBudget,
    alertThreshold: activeBudget.alertThreshold,
  });

  return { budget: activeBudget, guardrail };
};

/**
 * @route   GET /api/cart
 * @access  Private
 */
const getCart = async (req, res, next) => {
  try {
    let cart = await populateCart(Cart.findOne({ userId: req.user._id }));

    if (!cart) {
      cart = await Cart.create({
        userId: req.user._id,
        items: [],
        totalPrice: 0,
      });
    }

    const { budget, guardrail } = await syncUserBudgetWithCart(req.user._id, cart.totalPrice);

    return res.status(200).json({
      success: true,
      cart,
      remainingBudget: budget ? budget.remainingBudget : null,
      sessionBudget: budget ? budget.initialBudget : null,
      budgetStatus: guardrail,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   POST /api/cart/add
 * @access  Private (+ budgetGuardrailMiddleware)
 */
const addToCart = async (req, res, next) => {
  try {
    const product = req.targetProduct;
    const quantity = Number(req.body.quantity ?? 1);
    const size = req.body.size ? String(req.body.size).trim() : '';
    const color = req.body.color ? String(req.body.color).trim() : '';

    if (product.stockLevel < quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock for "${product.title}". Only ${product.stockLevel} available.`,
      });
    }

    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      cart = new Cart({ userId: req.user._id, items: [], totalPrice: 0 });
    }

    const existingIndex = cart.items.findIndex(
      (item) =>
        String(item.productId) === String(product._id) &&
        item.size === size &&
        item.color === color
    );

    if (existingIndex > -1) {
      const newQty = cart.items[existingIndex].quantity + quantity;
      if (product.stockLevel < newQty) {
        return res.status(400).json({
          success: false,
          message: `Cannot add ${quantity} more of "${product.title}". Maximum available stock is ${product.stockLevel}.`,
        });
      }
      cart.items[existingIndex].quantity = newQty;
      cart.items[existingIndex].priceAtPurchase = product.price;
    } else {
      cart.items.push({
        productId: product._id,
        quantity,
        priceAtPurchase: product.price,
        size,
        color,
      });
    }

    cart.recalculateTotal();
    await cart.save();

    const populatedCart = await populateCart(Cart.findById(cart._id));
    const { budget, guardrail } = await syncUserBudgetWithCart(req.user._id, cart.totalPrice);

    return res.status(200).json({
      success: true,
      message: 'Item added to cart',
      cart: populatedCart,
      remainingBudget: budget ? budget.remainingBudget : null,
      sessionBudget: budget ? budget.initialBudget : null,
      budgetStatus: guardrail,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   PUT /api/cart/update
 * @access  Private (+ budgetGuardrailMiddleware)
 */
const updateCartItem = async (req, res, next) => {
  try {
    const product = req.targetProduct;
    const quantity = Number(req.body.quantity);
    const size = req.body.size !== undefined ? String(req.body.size).trim() : '';
    const color = req.body.color !== undefined ? String(req.body.color).trim() : '';

    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart || !cart.items.length) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found or empty',
      });
    }

    const itemIndex = cart.items.findIndex((item) => {
      if (String(item.productId) !== String(product._id)) return false;
      if (size && item.size !== size) return false;
      if (color && item.color !== color) return false;
      return true;
    });

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart',
      });
    }

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      if (product.stockLevel < quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for "${product.title}". Only ${product.stockLevel} available.`,
        });
      }
      cart.items[itemIndex].quantity = quantity;
      cart.items[itemIndex].priceAtPurchase = product.price;
    }

    cart.recalculateTotal();
    await cart.save();

    const populatedCart = await populateCart(Cart.findById(cart._id));
    const { budget, guardrail } = await syncUserBudgetWithCart(req.user._id, cart.totalPrice);

    return res.status(200).json({
      success: true,
      message: quantity <= 0 ? 'Item removed from cart' : 'Cart item quantity updated',
      cart: populatedCart,
      remainingBudget: budget ? budget.remainingBudget : null,
      sessionBudget: budget ? budget.initialBudget : null,
      budgetStatus: guardrail,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   DELETE /api/cart/remove/:productId
 * @access  Private
 */
const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { size, color } = req.query;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format',
      });
    }

    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    const initialLength = cart.items.length;
    cart.items = cart.items.filter((item) => {
      if (String(item.productId) !== String(productId)) return true;
      if (size !== undefined && item.size !== String(size).trim()) return true;
      if (color !== undefined && item.color !== String(color).trim()) return true;
      return false;
    });

    if (cart.items.length === initialLength) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart',
      });
    }

    cart.recalculateTotal();
    await cart.save();

    const populatedCart = await populateCart(Cart.findById(cart._id));
    const { budget, guardrail } = await syncUserBudgetWithCart(req.user._id, cart.totalPrice);

    return res.status(200).json({
      success: true,
      message: 'Item removed from cart',
      cart: populatedCart,
      remainingBudget: budget ? budget.remainingBudget : null,
      sessionBudget: budget ? budget.initialBudget : null,
      budgetStatus: guardrail,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
};
