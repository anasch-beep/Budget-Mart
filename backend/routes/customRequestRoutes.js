const express = require('express');
const {
  createCustomRequest,
  getMyCustomRequests,
} = require('../controllers/customRequestController');
const { protect, optionalProtect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', optionalProtect, createCustomRequest);
router.get('/my-requests', protect, getMyCustomRequests);

module.exports = router;
