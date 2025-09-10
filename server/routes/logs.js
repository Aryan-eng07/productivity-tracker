const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { addLogs, getAnalytics } = require('../controllers/logController');

// @route   POST api/logs
// @desc    Add new time logs
// @access  Private
router.post('/', auth, addLogs);

// @route   GET api/logs/analytics
// @desc    Get productivity analytics
// @access  Private
router.get('/analytics', auth, getAnalytics);

module.exports = router;