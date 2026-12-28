const express = require('express');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');
const budgetGuardrailMiddleware = require('../middleware/budgetGuardrailMiddleware');

const router = express.Router();

router.use(protect);

router.get('/', getCart);
router.post('/add', budgetGuardrailMiddleware, addToCart);
router.put('/update', budgetGuardrailMiddleware, updateCartItem);
router.delete('/remove/:productId', removeFromCart);

module.exports = router;
