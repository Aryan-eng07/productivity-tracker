const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
  getClassifications,
  setClassification,
} = require('../controllers/classificationController');

// @route   GET api/classifications
// @desc    Get all of a user's classifications
// @access  Private
router.get('/', auth, getClassifications);

// @route   POST api/classifications
// @desc    Set or update a classification for a domain
// @access  Private
router.post('/', auth, setClassification);

module.exports = router;