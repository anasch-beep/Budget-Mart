const mongoose = require('mongoose');
const Product = require('../models/Product');

/**
 * Escapes regex metacharacters for safe MongoDB regex queries.
 */
const escapeRegex = (str = '') => String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Evaluates a cart total against a session budget and returns status,
 * threshold alert flags, remaining balance, and overrun details.
 */
const evaluateBudgetStatus = ({ cartTotal = 0, sessionBudget = 0, alertThreshold = 75 }) => {
  const numericCartTotal = Number(cartTotal);
  const numericBudget = Number(sessionBudget);
  const numericThreshold = Number(alertThreshold) || 75;

  if (!Number.isFinite(numericBudget) || numericBudget <= 0) {
    return {
      status: 'No_Budget_Set',
      message: 'No active session budget set.',
      alertMessage: 'No active session budget set.',
    };
  }

  const safeCartTotal = Number.isFinite(numericCartTotal) && numericCartTotal >= 0 ? numericCartTotal : 0;
  const usagePercentage = Number(((safeCartTotal / numericBudget) * 100).toFixed(2));
  const remainingBalance = Number((numericBudget - safeCartTotal).toFixed(2));

  const thresholdAlerts = {
    reached50: usagePercentage >= 50,
    reached75: usagePercentage >= 75,
    reached90: usagePercentage >= 90,
    reachedCustomThreshold: usagePercentage >= numericThreshold,
    exceeded100: safeCartTotal > numericBudget,
  };

  const triggeredThresholds = [];
  if (thresholdAlerts.reached50) triggeredThresholds.push('50%');
  if (thresholdAlerts.reached75) triggeredThresholds.push('75%');
  if (thresholdAlerts.reached90) triggeredThresholds.push('90%');

  if (safeCartTotal > numericBudget) {
    const overrunAmount = Number((safeCartTotal - numericBudget).toFixed(2));
    return {
      status: 'EXCEEDED',
      usagePercentage,
      remainingBalance,
      overrunAmount,
      sessionBudget: numericBudget,
      cartTotal: safeCartTotal,
      thresholdAlerts,
      triggeredThresholds,
      alertMessage: `Budget exceeded by Rs. ${overrunAmount.toLocaleString()}. Remove items or swap for lower-cost alternatives.`,
    };
  }

  if (usagePercentage >= 90) {
    return {
      status: 'CRITICAL_WARNING',
      usagePercentage,
      remainingBalance,
      sessionBudget: numericBudget,
      cartTotal: safeCartTotal,
      thresholdAlerts,
      triggeredThresholds,
      alertMessage: `Critical warning: you have used ${usagePercentage}% of your budget. Only Rs. ${remainingBalance.toLocaleString()} remaining.`,
    };
  }

  if (usagePercentage >= 75) {
    return {
      status: 'WARNING_75',
      usagePercentage,
      remainingBalance,
      sessionBudget: numericBudget,
      cartTotal: safeCartTotal,
      thresholdAlerts,
      triggeredThresholds,
      alertMessage: `Warning: you have used ${usagePercentage}% of your budget (Rs. ${remainingBalance.toLocaleString()} remaining).`,
    };
  }

  if (usagePercentage >= 50) {
    return {
      status: 'WARNING_50',
      usagePercentage,
      remainingBalance,
      sessionBudget: numericBudget,
      cartTotal: safeCartTotal,
      thresholdAlerts,
      triggeredThresholds,
      alertMessage: `Notice: you have reached ${usagePercentage}% of your shopping budget.`,
    };
  }

  return {
    status: 'WITHIN_LIMIT',
    usagePercentage,
    remainingBalance,
    sessionBudget: numericBudget,
    cartTotal: safeCartTotal,
    thresholdAlerts,
    triggeredThresholds,
    alertMessage: `You are comfortably within your budget (Rs. ${remainingBalance.toLocaleString()} remaining).`,
  };
};

/**
 * Finds lower-cost in-stock alternative products, prioritizing same-category
 * items that fit within maxPrice, then broader affordable items.
 */
const findBudgetAlternatives = async ({
  maxPrice,
  category,
  excludeProductId,
  limit = 5,
}) => {
  const selectFields = 'title price category brand gender size color images rating stockLevel';
  const baseFilter = { stockLevel: { $gt: 0 } };

  if (excludeProductId && mongoose.Types.ObjectId.isValid(excludeProductId)) {
    baseFilter._id = { $ne: new mongoose.Types.ObjectId(excludeProductId) };
  }

  const results = [];
  const seenIds = new Set();

  const appendUnique = (docs) => {
    for (const doc of docs) {
      const id = String(doc._id);
      if (!seenIds.has(id) && results.length < limit) {
        seenIds.add(id);
        results.push(doc);
      }
    }
  };

  const hasValidMaxPrice = Number.isFinite(Number(maxPrice)) && Number(maxPrice) > 0;
  const priceCap = hasValidMaxPrice ? Number(maxPrice) : null;

  // 1. Same category and within budget cap
  if (category && priceCap !== null) {
    const sameCategoryAffordable = await Product.find({
      ...baseFilter,
      category,
      price: { $lte: priceCap },
    })
      .select(selectFields)
      .sort({ price: 1, rating: -1 })
      .limit(limit)
      .lean();
    appendUnique(sameCategoryAffordable);
  }

  // 2. Lower-cost same-category items
  if (category && results.length < limit) {
    const sameCategoryCheapest = await Product.find({
      ...baseFilter,
      category,
      ...(seenIds.size > 0
        ? { _id: { $ne: baseFilter._id?.$ne, $nin: Array.from(seenIds) } }
        : {}),
    })
      .select(selectFields)
      .sort({ price: 1, rating: -1 })
      .limit(limit - results.length)
      .lean();
    appendUnique(sameCategoryCheapest);
  }

  // 3. Any in-stock products within budget cap
  if (priceCap !== null && results.length < limit) {
    const anyAffordable = await Product.find({
      ...baseFilter,
      price: { $lte: priceCap },
    })
      .select(selectFields)
      .sort({ price: 1, rating: -1 })
      .limit(limit * 2)
      .lean();
    appendUnique(anyAffordable);
  }

  // 4. Fallback to lowest-priced in-stock items
  if (results.length < limit) {
    const cheapestFallback = await Product.find(baseFilter)
      .select(selectFields)
      .sort({ price: 1, rating: -1 })
      .limit(limit * 2)
      .lean();
    appendUnique(cheapestFallback);
  }

  return results;
};

module.exports = {
  escapeRegex,
  evaluateBudgetStatus,
  findBudgetAlternatives,
};
