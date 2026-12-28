const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
      maxlength: [200, 'Product title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      validate: {
        validator: (value) => typeof value === 'number' && Number.isFinite(value) && value > 0,
        message: 'Product price must be greater than 0',
      },
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      trim: true,
      index: true,
    },
    brand: {
      type: String,
      trim: true,
      default: 'BudgetMart',
    },
    gender: {
      type: String,
      enum: {
        values: ['Men', 'Women', 'Unisex', 'Kids', 'N/A'],
        message: 'Invalid gender value',
      },
      default: 'Unisex',
    },
    size: {
      type: [String],
      default: [],
    },
    color: {
      type: [String],
      default: [],
    },
    stockLevel: {
      type: Number,
      min: [0, 'Stock level cannot be negative'],
      default: 0,
    },
    images: {
      type: [String],
      default: [],
    },
    rating: {
      type: Number,
      min: [0, 'Rating cannot be less than 0'],
      max: [5, 'Rating cannot exceed 5'],
      default: 0,
    },
    soldQuantity: {
      type: Number,
      min: [0, 'Sold quantity cannot be negative'],
      default: 0,
    },
    unit: {
      type: String,
      trim: true,
      default: '',
    },
    originalPrice: {
      type: Number,
      default: null,
    },
    discount: {
      type: String,
      trim: true,
      default: null,
    },
    badge: {
      type: String,
      trim: true,
      default: null,
    },
    isDeal: {
      type: Boolean,
      default: false,
      index: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ category: 1, gender: 1, price: 1 });
productSchema.index({ rating: -1, soldQuantity: -1 });
productSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Product', productSchema);
