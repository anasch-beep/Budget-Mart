const jwt = require('jsonwebtoken');

/**
 * Generates a signed JWT containing user identity and role claims.
 * Defaults to 40h expiry per API contract.
 */
const generateToken = (user) => {
  const secret = process.env.JWT_SECRET;
  if (!secret || !secret.trim()) {
    throw new Error('JWT_SECRET is not configured in environment variables.');
  }

  const userId = user._id ? user._id.toString() : String(user.id || user.userId);
  const role = user.role || 'Customer';

  return jwt.sign(
    {
      id: userId,
      userId,
      role,
    },
    secret,
    { expiresIn: '40h' }
  );
};

module.exports = generateToken;
