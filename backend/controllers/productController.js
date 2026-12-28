const mongoose = require('mongoose');
const Product = require('../models/Product');
const { escapeRegex } = require('../utils/budgetUtils');

/**
 * @route   GET /api/products
 * @access  Public
 */
const getProducts = async (req, res, next) => {
  try {
    const {
      search,
      category,
      brand,
      gender,
      size,
      color,
      minPrice,
      maxPrice,
      isDeal,
      sortBy = 'newest',
      page = 1,
      limit = 20,
    } = req.query;

    const filter = {};

    if (search && String(search).trim()) {
      const regex = new RegExp(escapeRegex(String(search).trim()), 'i');
      filter.$or = [{ title: regex }, { description: regex }, { brand: regex }];
    }

    if (category && String(category).trim() && String(category).toLowerCase() !== 'all') {
      filter.category = new RegExp(`^${escapeRegex(String(category).trim())}$`, 'i');
    }

    if (brand && String(brand).trim()) {
      filter.brand = new RegExp(escapeRegex(String(brand).trim()), 'i');
    }

    if (gender && String(gender).trim() && String(gender).toLowerCase() !== 'all') {
      filter.gender = new RegExp(`^${escapeRegex(String(gender).trim())}$`, 'i');
    }

    if (size && String(size).trim()) {
      const sizes = String(size)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (sizes.length > 0) {
        filter.size = { $in: sizes };
      }
    }

    if (color && String(color).trim()) {
      const colorRegex = new RegExp(escapeRegex(String(color).trim()), 'i');
      filter.color = { $elemMatch: { $regex: colorRegex } };
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined && minPrice !== '') {
        const minVal = Number(minPrice);
        if (!Number.isFinite(minVal) || minVal < 0) {
          return res.status(400).json({
            success: false,
            message: 'minPrice must be a non-negative number',
          });
        }
        filter.price.$gte = minVal;
      }
      if (maxPrice !== undefined && maxPrice !== '') {
        const maxVal = Number(maxPrice);
        if (!Number.isFinite(maxVal) || maxVal < 0) {
          return res.status(400).json({
            success: false,
            message: 'maxPrice must be a non-negative number',
          });
        }
        filter.price.$lte = maxVal;
      }
      if (Object.keys(filter.price).length === 0) {
        delete filter.price;
      }
    }

    if (isDeal === 'true') {
      filter.isDeal = true;
    }

    let sortOption = { createdAt: -1 };
    switch (sortBy) {
      case 'priceAsc':
        sortOption = { price: 1 };
        break;
      case 'priceDesc':
        sortOption = { price: -1 };
        break;
      case 'popular':
        sortOption = { soldQuantity: -1, rating: -1 };
        break;
      case 'rating':
        sortOption = { rating: -1, soldQuantity: -1 };
        break;
      case 'newest':
      default:
        sortOption = { createdAt: -1 };
        break;
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .select('-__v')
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Product.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: products.length,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
      products,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/products/categories
 * @access  Public
 */
const getProductCategories = async (_req, res, next) => {
  try {
    const categories = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          sampleImage: { $first: { $arrayElemAt: ['$images', 0] } },
        },
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0,
          name: '$_id',
          count: 1,
          img: '$sampleImage',
        },
      },
    ]);

    const totalProducts = categories.reduce((sum, c) => sum + c.count, 0);

    return res.status(200).json({
      success: true,
      totalProducts,
      categories,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/products/bestsellers
 * @access  Public
 */
const getBestsellers = async (_req, res, next) => {
  try {
    const products = await Product.find({})
      .select('-__v')
      .sort({ rating: -1, soldQuantity: -1 })
      .limit(5)
      .lean();

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/products/new-arrivals
 * @access  Public
 */
const getNewArrivals = async (_req, res, next) => {
  try {
    const products = await Product.find({})
      .select('-__v')
      .sort({ createdAt: -1 })
      .limit(8)
      .lean();

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/products/:id
 * @access  Public
 */
const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format',
      });
    }

    const product = await Product.findById(id).select('-__v').lean();
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/products/:id/similar
 * @access  Public
 */
const getSimilarProducts = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format',
      });
    }

    const currentProduct = await Product.findById(id).select('category gender').lean();
    if (!currentProduct) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    const similarProducts = await Product.find({
      _id: { $ne: new mongoose.Types.ObjectId(id) },
      category: currentProduct.category,
      gender: currentProduct.gender,
    })
      .select('-__v')
      .sort({ rating: -1, soldQuantity: -1 })
      .limit(4)
      .lean();

    return res.status(200).json({
      success: true,
      count: similarProducts.length,
      products: similarProducts,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getProducts,
  getProductCategories,
  getBestsellers,
  getNewArrivals,
  getProductById,
  getSimilarProducts,
};
