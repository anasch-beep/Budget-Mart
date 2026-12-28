const express = require('express');
const {
  createPayPalTransaction,
  finalizeCheckout,
} = require('../controllers/checkoutController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/create-paypal-transaction', createPayPalTransaction);
router.post('/finalize', finalizeCheckout);

module.exports = router;
