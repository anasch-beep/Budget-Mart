const crypto = require('crypto');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Product = require('../models/Product');
const SessionBudget = require('../models/SessionBudget');

const hasLivePayPalCredentials = () =>
  Boolean(
    process.env.PAYPAL_CLIENT_ID &&
      process.env.PAYPAL_CLIENT_ID.trim() &&
      process.env.PAYPAL_CLIENT_SECRET &&
      process.env.PAYPAL_CLIENT_SECRET.trim()
  );

const getPayPalBaseUrl = () =>
  (process.env.PAYPAL_API_BASE || 'https://api-m.sandbox.paypal.com').replace(/\/+$/, '');

const fetchPayPalAccessToken = async () => {
  const credentials = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID.trim()}:${process.env.PAYPAL_CLIENT_SECRET.trim()}`
  ).toString('base64');

  const response = await fetch(`${getPayPalBaseUrl()}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`PayPal authentication failed (${response.status}): ${errText}`);
  }

  const data = await response.json();
  return data.access_token;
};

/**
 * @route   POST /api/checkout/create-paypal-transaction
 * @access  Private
 */
const createPayPalTransaction = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id }).populate(
      'items.productId',
      'title price stockLevel'
    );

    if (!cart || !cart.items.length) {
      return res.status(400).json({
        success: false,
        message: 'Cannot initiate checkout with an empty cart',
      });
    }

    for (const item of cart.items) {
      if (!item.productId) {
        return res.status(400).json({
          success: false,
          message: 'One or more products in your cart are no longer available',
        });
      }
      if (item.productId.stockLevel < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for "${item.productId.title}". Only ${item.productId.stockLevel} left.`,
        });
      }
    }

    const currency = (req.body.currency || 'USD').toUpperCase();
    const amountValue = Number(cart.totalPrice).toFixed(2);

    if (hasLivePayPalCredentials()) {
      const accessToken = await fetchPayPalAccessToken();
      const orderRes = await fetch(`${getPayPalBaseUrl()}/v2/checkout/orders`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          intent: 'CAPTURE',
          purchase_units: [
            {
              reference_id: String(req.user._id),
              amount: {
                currency_code: currency,
                value: amountValue,
              },
            },
          ],
        }),
      });

      if (!orderRes.ok) {
        const errText = await orderRes.text();
        return res.status(502).json({
          success: false,
          message: `PayPal order creation failed: ${errText}`,
        });
      }

      const paypalOrder = await orderRes.json();
      return res.status(200).json({
        success: true,
        mode: 'live',
        orderID: paypalOrder.id,
        status: paypalOrder.status,
        amount: Number(amountValue),
        currency,
        links: paypalOrder.links || [],
      });
    }

    // Clean development mock fallback when PayPal credentials are not configured
    const mockOrderId = `MOCK-PAYPAL-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
    return res.status(200).json({
      success: true,
      mode: 'mock',
      orderID: mockOrderId,
      status: 'CREATED',
      amount: Number(amountValue),
      currency,
      message: 'PayPal credentials not configured; mock transaction created for development mode.',
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   POST /api/checkout/finalize
 * @access  Private
 */
const finalizeCheckout = async (req, res, next) => {
  const decrementedItems = [];

  try {
    const {
      paypalOrderId,
      paymentResult = {},
      shippingAddress,
      paymentMethod = 'PayPal',
      mockApproved = true,
    } = req.body;

    if (
      !shippingAddress ||
      !shippingAddress.address ||
      !shippingAddress.city ||
      !shippingAddress.postalCode
    ) {
      return res.status(400).json({
        success: false,
        message: 'shippingAddress with address, city, and postalCode is required',
      });
    }

    const cart = await Cart.findOne({ userId: req.user._id }).populate(
      'items.productId',
      'title price stockLevel'
    );

    if (!cart || !cart.items.length) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty; nothing to finalize',
      });
    }

    // Verify PayPal payment (live capture if credentials present & non-mock ID, else mock approval)
    let verifiedPayment = {
      id: paypalOrderId || paymentResult.id || `MOCK-CAP-${Date.now()}`,
      status: 'COMPLETED',
      updateTime: new Date().toISOString(),
      emailAddress: paymentResult.emailAddress || req.user.email || '',
    };

    const isMockOrder =
      !paypalOrderId || String(paypalOrderId).startsWith('MOCK-PAYPAL-');

    if (hasLivePayPalCredentials() && !isMockOrder) {
      const accessToken = await fetchPayPalAccessToken();
      const captureRes = await fetch(
        `${getPayPalBaseUrl()}/v2/checkout/orders/${encodeURIComponent(paypalOrderId)}/capture`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!captureRes.ok) {
        const errText = await captureRes.text();
        return res.status(400).json({
          success: false,
          message: `PayPal payment verification failed: ${errText}`,
        });
      }

      const captureData = await captureRes.json();
      if (captureData.status !== 'COMPLETED') {
        return res.status(400).json({
          success: false,
          message: `PayPal payment not completed (status: ${captureData.status})`,
        });
      }

      verifiedPayment = {
        id: captureData.id,
        status: captureData.status,
        updateTime: captureData.update_time || new Date().toISOString(),
        emailAddress: captureData.payer?.email_address || req.user.email || '',
      };
    } else if (mockApproved === false) {
      return res.status(400).json({
        success: false,
        message: 'Payment was not approved',
      });
    }

    // Build order items and atomically deduct stock level per product
    const orderItems = [];
    for (const item of cart.items) {
      const productId = item.productId?._id || item.productId;
      const qty = Number(item.quantity);

      const updatedProduct = await Product.findOneAndUpdate(
        { _id: productId, stockLevel: { $gte: qty } },
        { $inc: { stockLevel: -qty, soldQuantity: qty } },
        { new: true }
      );

      if (!updatedProduct) {
        // Roll back previously decremented items to preserve stock consistency
        for (const prev of decrementedItems) {
          await Product.findByIdAndUpdate(prev.productId, {
            $inc: { stockLevel: prev.quantity, soldQuantity: -prev.quantity },
          });
        }
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for "${item.productId?.title || productId}". Please update your cart.`,
        });
      }

      decrementedItems.push({ productId, quantity: qty });
      orderItems.push({
        productId,
        quantity: qty,
        priceAtPurchase: Number(item.priceAtPurchase),
        size: item.size || '',
        color: item.color || '',
      });
    }

    const totalPrice = Number(
      orderItems
        .reduce((sum, i) => sum + i.priceAtPurchase * i.quantity, 0)
        .toFixed(2)
    );

    const order = await Order.create({
      userId: req.user._id,
      orderItems,
      shippingAddress: {
        fullName: shippingAddress.fullName || req.user.name || '',
        phone: shippingAddress.phone || '',
        address: String(shippingAddress.address).trim(),
        city: String(shippingAddress.city).trim(),
        postalCode: String(shippingAddress.postalCode).trim(),
        country: shippingAddress.country || 'Pakistan',
      },
      paymentMethod,
      paymentResult: verifiedPayment,
      paymentStatus: 'Paid',
      totalPrice,
      status: 'Processing',
    });

    // Clear active user cart and reset active session budget headroom
    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    const activeBudget = await SessionBudget.findOne({
      userId: req.user._id,
      isActive: true,
    }).sort({ updatedAt: -1 });
    if (activeBudget) {
      activeBudget.remainingBudget = activeBudget.initialBudget;
      activeBudget.isExceeded = false;
      await activeBudget.save();
    }

    const populatedOrder = await Order.findById(order._id)
      .populate('orderItems.productId', 'title price images category')
      .lean();

    return res.status(201).json({
      success: true,
      message: 'Order finalized successfully',
      order: populatedOrder,
    });
  } catch (error) {
    // Roll back stock decrements on unexpected failure before order creation
    if (decrementedItems.length > 0) {
      for (const prev of decrementedItems) {
        await Product.findByIdAndUpdate(prev.productId, {
          $inc: { stockLevel: prev.quantity, soldQuantity: -prev.quantity },
        }).catch(() => {});
      }
    }
    return next(error);
  }
};

module.exports = {
  createPayPalTransaction,
  finalizeCheckout,
};
