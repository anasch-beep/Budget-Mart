const express = require('express');
const { getMyOrders, getOrderById } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/my-orders', getMyOrders);
router.get('/:id', getOrderById);

module.exports = router;
