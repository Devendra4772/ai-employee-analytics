const express = require('express');
const router = express.Router();
const { getRecommendation } = require('../controllers/aiController');
const auth = require('../middleware/authMiddleware');

// @route   POST api/ai/recommend
// @desc    Get AI recommendation for an employee
// @access  Private
router.post('/recommend', auth, getRecommendation);

module.exports = router;
