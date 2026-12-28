const crypto = require('crypto');
const SessionBudget = require('../models/SessionBudget');
const Cart = require('../models/Cart');
const { evaluateBudgetStatus, findBudgetAlternatives } = require('../utils/budgetUtils');

const resolveSessionId = (req) =>
  (req.body && req.body.sessionId) ||
  (req.query && req.query.sessionId) ||
  req.headers['x-session-id'] ||
  null;

const findActiveBudgetForRequest = async (req) => {
  if (req.user) {
    return SessionBudget.findOne({ userId: req.user._id, isActive: true }).sort({ updatedAt: -1 });
  }

  const sessionId = resolveSessionId(req);
  if (!sessionId) {
    return null;
  }

  return SessionBudget.findOne({ sessionId: String(sessionId), isActive: true }).sort({
    updatedAt: -1,
  });
};

/**
 * @route   POST /api/budget/set
 * @access  Public / Private (optionalProtect)
 */
const setSessionBudget = async (req, res, next) => {
  try {
    const rawBudget = req.body.initialBudget ?? req.body.sessionBudget;
    const initialBudget = Number(rawBudget);

    if (!Number.isFinite(initialBudget) || initialBudget <= 0) {
      return res.status(400).json({
        success: false,
        message: 'initialBudget must be a number greater than 0',
      });
    }

    const alertThreshold =
      req.body.alertThreshold !== undefined ? Number(req.body.alertThreshold) : 75;
    if (!Number.isFinite(alertThreshold) || alertThreshold < 1 || alertThreshold > 100) {
      return res.status(400).json({
        success: false,
        message: 'alertThreshold must be between 1 and 100',
      });
    }

    let currentCartTotal = 0;
    if (req.user) {
      const cart = await Cart.findOne({ userId: req.user._id }).select('totalPrice').lean();
      currentCartTotal = cart ? Number(cart.totalPrice || 0) : 0;
    } else if (req.body.cartTotal !== undefined) {
      const parsedCartTotal = Number(req.body.cartTotal);
      if (Number.isFinite(parsedCartTotal) && parsedCartTotal >= 0) {
        currentCartTotal = parsedCartTotal;
      }
    }

    const remainingBudget = Number((initialBudget - currentCartTotal).toFixed(2));
    const isExceeded = currentCartTotal > initialBudget;

    let sessionId = resolveSessionId(req);
    if (!req.user && !sessionId) {
      sessionId = `guest-${crypto.randomUUID()}`;
    }

    const filter = req.user
      ? { userId: req.user._id, isActive: true }
      : { sessionId: String(sessionId), isActive: true };

    const budget = await SessionBudget.findOneAndUpdate(
      filter,
      {
        $set: {
          userId: req.user ? req.user._id : null,
          sessionId: sessionId ? String(sessionId) : null,
          initialBudget,
          remainingBudget,
          alertThreshold,
          isExceeded,
          isActive: true,
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    const guardrail = evaluateBudgetStatus({
      cartTotal: currentCartTotal,
      sessionBudget: budget.initialBudget,
      alertThreshold: budget.alertThreshold,
    });

    return res.status(200).json({
      success: true,
      budget,
      sessionId: budget.sessionId,
      guardrail,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/budget/current
 * @access  Public / Private (optionalProtect)
 */
const getCurrentBudget = async (req, res, next) => {
  try {
    const budget = await findActiveBudgetForRequest(req);

    if (!budget) {
      return res.status(200).json({
        success: true,
        hasActiveBudget: false,
        status: 'No_Budget_Set',
        budget: null,
        guardrail: {
          status: 'No_Budget_Set',
          message: 'No active session budget set.',
        },
      });
    }

    let currentCartTotal = Math.max(0, Number((budget.initialBudget - budget.remainingBudget).toFixed(2)));
    if (req.user) {
      const cart = await Cart.findOne({ userId: req.user._id }).select('totalPrice').lean();
      currentCartTotal = cart ? Number(cart.totalPrice || 0) : 0;

      const updatedRemaining = Number((budget.initialBudget - currentCartTotal).toFixed(2));
      const updatedExceeded = currentCartTotal > budget.initialBudget;
      if (budget.remainingBudget !== updatedRemaining || budget.isExceeded !== updatedExceeded) {
        budget.remainingBudget = updatedRemaining;
        budget.isExceeded = updatedExceeded;
        await budget.save();
      }
    }

    const guardrail = evaluateBudgetStatus({
      cartTotal: currentCartTotal,
      sessionBudget: budget.initialBudget,
      alertThreshold: budget.alertThreshold,
    });

    return res.status(200).json({
      success: true,
      hasActiveBudget: true,
      budget,
      cartTotal: currentCartTotal,
      guardrail,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   POST /api/budget/check-guardrail
 * @access  Public / Private (optionalProtect)
 */
const checkGuardrail = async (req, res, next) => {
  try {
    const {
      cartTotal,
      sessionBudget,
      category,
      excludeProductId,
      alertThreshold = 75,
    } = req.body;

    let effectiveBudget = sessionBudget !== undefined ? Number(sessionBudget) : NaN;
    let effectiveThreshold = Number(alertThreshold) || 75;

    if (!Number.isFinite(effectiveBudget)) {
      const activeBudget = await findActiveBudgetForRequest(req);
      if (activeBudget) {
        effectiveBudget = activeBudget.initialBudget;
        effectiveThreshold = activeBudget.alertThreshold;
      } else {
        effectiveBudget = 0;
      }
    }

    if (!Number.isFinite(effectiveBudget) || effectiveBudget <= 0) {
      return res.status(200).json({
        success: true,
        status: 'No_Budget_Set',
        message: 'No active session budget set.',
      });
    }

    const numericCartTotal = Number(cartTotal ?? 0);
    if (!Number.isFinite(numericCartTotal) || numericCartTotal < 0) {
      return res.status(400).json({
        success: false,
        message: 'cartTotal must be a non-negative number',
      });
    }

    const evaluation = evaluateBudgetStatus({
      cartTotal: numericCartTotal,
      sessionBudget: effectiveBudget,
      alertThreshold: effectiveThreshold,
    });

    if (evaluation.status === 'EXCEEDED') {
      const recommendations = await findBudgetAlternatives({
        maxPrice: evaluation.remainingBalance > 0 ? evaluation.remainingBalance : undefined,
        category,
        excludeProductId,
        limit: 5,
      });

      return res.status(200).json({
        success: true,
        ...evaluation,
        recommendations,
      });
    }

    return res.status(200).json({
      success: true,
      ...evaluation,
      recommendations: [],
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  setSessionBudget,
  getCurrentBudget,
  checkGuardrail,
};
