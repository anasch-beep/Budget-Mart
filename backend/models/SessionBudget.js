const mongoose = require('mongoose');

const sessionBudgetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },
    sessionId: {
      type: String,
      default: null,
      trim: true,
      index: true,
    },
    initialBudget: {
      type: Number,
      required: [true, 'Initial budget is required'],
      validate: {
        validator: (value) => typeof value === 'number' && Number.isFinite(value) && value > 0,
        message: 'Initial budget must be greater than 0',
      },
    },
    remainingBudget: {
      type: Number,
      required: [true, 'Remaining budget is required'],
    },
    alertThreshold: {
      type: Number,
      default: 75,
      min: [1, 'Alert threshold must be at least 1%'],
      max: [100, 'Alert threshold cannot exceed 100%'],
    },
    isExceeded: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('SessionBudget', sessionBudgetSchema);
