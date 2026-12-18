const express = require('express');
const router = express.Router();
const Schedule = require('../models/Schedule');
const { protect } = require('../middleware/auth');

// @route   POST /api/schedule
// @desc    Create schedule entry
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const schedule = await Schedule.create({
      ...req.body,
      user: req.user.id
    });
    res.status(201).json({ success: true, data: schedule });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/schedule
// @desc    Get all schedule entries for user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const schedules = await Schedule.find({ user: req.user.id }).sort({ date: 1 });
    res.json({ success: true, data: schedules });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
