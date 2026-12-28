const mongoose = require('mongoose');
const CustomRequest = require('../models/CustomRequest');

/**
 * @route   POST /api/custom-request (alias: /api/custom-size)
 * @access  Public / Private (optionalProtect)
 */
const createCustomRequest = async (req, res, next) => {
  try {
    const { productId, title, description, imageURL, measurementNotes } = req.body;

    if (!description || !String(description).trim()) {
      return res.status(400).json({
        success: false,
        message: 'description is required',
      });
    }

    if (!imageURL || !String(imageURL).trim()) {
      return res.status(400).json({
        success: false,
        message: 'imageURL is required',
      });
    }

    let validProductId = null;
    if (productId) {
      if (!mongoose.Types.ObjectId.isValid(productId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid productId format',
        });
      }
      validProductId = productId;
    }

    const customRequest = await CustomRequest.create({
      userId: req.user ? req.user._id : null,
      productId: validProductId,
      title: title ? String(title).trim() : 'Custom Measurement Request',
      description: String(description).trim(),
      imageURL: String(imageURL).trim(),
      measurementNotes: measurementNotes ? String(measurementNotes).trim() : '',
      status: 'Pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Custom measurement request submitted successfully',
      customRequest,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/custom-request/my-requests
 * @access  Private
 */
const getMyCustomRequests = async (req, res, next) => {
  try {
    const requests = await CustomRequest.find({ userId: req.user._id })
      .populate('productId', 'title price images category')
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: requests.length,
      customRequests: requests,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createCustomRequest,
  getMyCustomRequests,
};
