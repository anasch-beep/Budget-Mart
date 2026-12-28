const express = require('express');
const { uploadImage } = require('../controllers/uploadController');
const { optionalProtect } = require('../middleware/authMiddleware');
const { uploadImageMiddleware } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post('/', optionalProtect, uploadImageMiddleware, uploadImage);

module.exports = router;
