const express = require('express');
const {
  getProducts,
  getProductCategories,
  getBestsellers,
  getNewArrivals,
  getProductById,
  getSimilarProducts,
} = require('../controllers/productController');

const router = express.Router();

router.get('/', getProducts);
// Static routes MUST be registered before /:id
router.get('/categories', getProductCategories);
router.get('/bestsellers', getBestsellers);
router.get('/new-arrivals', getNewArrivals);
router.get('/:id/similar', getSimilarProducts);
router.get('/:id', getProductById);

module.exports = router;
