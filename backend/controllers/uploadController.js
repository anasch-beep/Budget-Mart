/**
 * @route   POST /api/upload
 * @access  Public / Private (optionalProtect)
 */
const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file provided. Send multipart/form-data with field name "image" or "file".',
      });
    }

    const filePath = `/uploads/${req.file.filename}`;
    const host = req.get('host');
    const protocol = req.protocol;
    const imageURL = host ? `${protocol}://${host}${filePath}` : filePath;

    return res.status(201).json({
      success: true,
      message: 'Image uploaded successfully',
      imageURL,
      filePath,
      filename: req.file.filename,
      size: req.file.size,
      mimetype: req.file.mimetype,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  uploadImage,
};
