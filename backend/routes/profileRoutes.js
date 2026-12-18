const express = require('express');
const router = express.Router();
const {
  getProfile,
  createOrUpdateProfile,
  getProfileStats,
  getDashboardData
} = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

router.get('/me', protect, getProfile);
router.post('/', protect, createOrUpdateProfile);
router.get('/stats', protect, getProfileStats);
router.get('/dashboard', protect, getDashboardData);

module.exports = router;