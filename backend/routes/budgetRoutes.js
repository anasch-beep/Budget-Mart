const express = require('express');
const {
  setSessionBudget,
  getCurrentBudget,
  checkGuardrail,
} = require('../controllers/budgetController');
const { optionalProtect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/set', optionalProtect, setSessionBudget);
router.get('/current', optionalProtect, getCurrentBudget);
router.post('/check-guardrail', optionalProtect, checkGuardrail);

module.exports = router;
