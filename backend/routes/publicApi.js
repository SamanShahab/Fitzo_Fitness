const express = require('express');
const router = express.Router();
const apiKeyAuth = require('../middleware/apiKeyAuth');
const User = require('../models/User');
const Profile = require('../models/Profile');
const Class = require('../models/Class');
const WorkoutNew = require('../models/WorkoutNew');

// @route   GET /api/public/members
// @desc    Get all members (requires API key)
// @access  Public with API key
router.get('/members', apiKeyAuth, async (req, res) => {
  try {
    const users = await User.find().select('-password').lean();
    const profiles = await Profile.find().lean();
    
    const data = users.map(user => {
      const profile = profiles.find(p => p.user && p.user.toString() === user._id.toString());
      return {
        id: user._id,
        name: user.name,
        email: user.email,
        profile: profile || null
      };
    });
    
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/public/classes
// @desc    Get all classes (requires API key)
// @access  Public with API key
router.get('/classes', apiKeyAuth, async (req, res) => {
  try {
    const classes = await Class.find().sort({ date: 1, startTime: 1 });
    res.json({ success: true, data: classes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/public/workouts
// @desc    Get all workouts (requires API key)
// @access  Public with API key
router.get('/workouts', apiKeyAuth, async (req, res) => {
  try {
    const workouts = await WorkoutNew.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, data: workouts });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/public/stats
// @desc    Get gym statistics (requires API key)
// @access  Public with API key
router.get('/stats', apiKeyAuth, async (req, res) => {
  try {
    const totalMembers = await User.countDocuments();
    const totalClasses = await Class.countDocuments();
    const totalWorkouts = await WorkoutNew.countDocuments();
    
    res.json({ 
      success: true, 
      data: {
        totalMembers,
        totalClasses,
        totalWorkouts,
        timestamp: new Date()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
