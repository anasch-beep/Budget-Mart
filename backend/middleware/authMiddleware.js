const jwt = require('jsonwebtoken');
const User = require('../models/User');

const extractBearerToken = (req) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
};

/**
 * Verifies Bearer JWT token and attaches req.user (without passwordHash).
 * Returns 401 if token is missing, invalid, expired, or user no longer exists.
 */
const protect = async (req, res, next) => {
  try {
    const token = extractBearerToken(req);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized: Bearer token missing',
      });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret || !secret.trim()) {
      return res.status(500).json({
        success: false,
        message: 'Server authentication configuration error',
      });
    }

    const decoded = jwt.verify(token, secret);
    const userId = decoded.id || decoded.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized: Invalid token payload',
      });
    }

    const user = await User.findById(userId).select('-passwordHash');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized: User account not found',
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    const message =
      error.name === 'TokenExpiredError'
        ? 'Not authorized: Token has expired'
        : 'Not authorized: Invalid token';
    return res.status(401).json({
      success: false,
      message,
    });
  }
};

/**
 * Attaches req.user when a valid Bearer token is provided; otherwise continues
 * with req.user = null for guest-accessible endpoints.
 */
const optionalProtect = async (req, res, next) => {
  try {
    const token = extractBearerToken(req);
    if (!token || !process.env.JWT_SECRET) {
      req.user = null;
      return next();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decoded.id || decoded.userId;
    if (!userId) {
      req.user = null;
      return next();
    }

    const user = await User.findById(userId).select('-passwordHash');
    req.user = user || null;
    return next();
  } catch (_error) {
    req.user = null;
    return next();
  }
};

/**
 * Grants access only to authenticated users with the Admin role.
 */
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'Admin') {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: 'Access denied: Administrator privileges required',
  });
};

module.exports = {
  protect,
  optionalProtect,
  adminOnly,
};
