const express = require('express');
const router = express.Router();
const {
  getProfile,
  createOrUpdateProfile,
  updateProfileField,
  uploadProfileImage,
  getProfileStats,
  getDashboardData,
  getProfileById,
  updateProfileById
} = require('../controllers/profileController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// User routes
router.get('/me', protect, getProfile);
router.get('/stats', protect, getProfileStats);
router.get('/dashboard', protect, getDashboardData);
router.post('/', protect, createOrUpdateProfile);
router.patch('/', protect, updateProfileField);
router.post('/upload-image', protect, upload.single('profileImage'), uploadProfileImage);

// Admin routes
router.get('/:id', protect, getProfileById);
router.put('/:id', protect, updateProfileById);

module.exports = router;
