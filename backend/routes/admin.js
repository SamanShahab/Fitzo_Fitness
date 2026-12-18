const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const User = require('../models/User');
const Profile = require('../models/Profile');
const Exercise = require('../models/Exercise');
const WorkoutNew = require('../models/WorkoutNew');
const Settings = require('../models/Settings');
const Class = require('../models/Class');

// @route   GET /api/admin/workouts
// @desc    Get all workouts (admin)
// @access  Private/Admin
router.get('/workouts', protect, authorize('admin'), async (req, res) => {
  try {
    const workouts = await WorkoutNew.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, data: workouts });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   POST /api/admin/workouts
// @desc    Create workout (admin)
// @access  Private/Admin
router.post('/workouts', protect, authorize('admin'), async (req, res) => {
  try {
    const workout = await WorkoutNew.create({ ...req.body, user: req.user.id });
    res.json({ success: true, data: workout });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   PUT /api/admin/workouts/:id
// @desc    Update workout (admin)
// @access  Private/Admin
router.put('/workouts/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const workout = await WorkoutNew.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: workout });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   DELETE /api/admin/workouts/:id
// @desc    Delete workout (admin)
// @access  Private/Admin
router.delete('/workouts/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await WorkoutNew.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Workout deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});
// @desc    Get all exercises (admin)
// @access  Private/Admin
router.get('/exercises', protect, authorize('admin'), async (req, res) => {
  try {
    const exercises = await Exercise.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.json({ success: true, data: exercises });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   POST /api/admin/exercises
// @desc    Create exercise (admin)
// @access  Private/Admin
router.post('/exercises', protect, authorize('admin'), async (req, res) => {
  try {
    const exercise = await Exercise.create({ ...req.body, user: req.user.id });
    res.json({ success: true, data: exercise });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   PUT /api/admin/exercises/:id
// @desc    Update exercise (admin)
// @access  Private/Admin
router.put('/exercises/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const exercise = await Exercise.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: exercise });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   DELETE /api/admin/exercises/:id
// @desc    Delete exercise (admin)
// @access  Private/Admin
router.delete('/exercises/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await Exercise.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Exercise deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/admin/users
// @desc    Get all users with their profiles
// @access  Public (temporarily)
router.get('/users', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).lean();
    const profiles = await Profile.find().lean();

    const profileMap = new Map();
    profiles.forEach(p => {
      if (p.user) {
        profileMap.set(p.user.toString(), p);
      }
    });

    const data = users.map(user => {
      const profile = profileMap.get(user._id.toString());
      return profile ? { ...profile, user } : { _id: user._id, user, fitnessGoal: 'Not Set', weight: null, gender: null };
    });
    
    res.json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// @route   GET /api/admin/settings
// @desc    Get admin settings
// @access  Public (temporarily for testing)
router.get('/settings', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({
        appearance: {
          theme: 'dark',
          primaryColor: '#00d9ff',
          secondaryColor: '#00ff9d',
          animationsEnabled: true,
          welcomeMessage: true,
          defaultDashboard: 'Analytics Dashboard'
        }
      });
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   POST /api/admin/settings
// @desc    Update admin settings
// @access  Public (temporarily for testing)
router.post('/settings', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create(req.body);
    } else {
      settings = await Settings.findOneAndUpdate({}, req.body, { new: true, runValidators: true });
    }
    res.json({ success: true, message: 'Settings updated successfully', data: settings });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/admin/classes
// @desc    Get all classes
// @access  Public (temporarily for testing)
router.get('/classes', async (req, res) => {
  try {
    const classes = await Class.find().sort({ date: 1, startTime: 1 });
    res.json({ success: true, data: classes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   POST /api/admin/classes
// @desc    Create new class
// @access  Public (temporarily for testing)
router.post('/classes', async (req, res) => {
  try {
    const newClass = await Class.create(req.body);
    res.json({ success: true, data: newClass });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   PUT /api/admin/classes/:id
// @desc    Update class
// @access  Public (temporarily for testing)
router.put('/classes/:id', async (req, res) => {
  try {
    const updatedClass = await Class.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: updatedClass });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   DELETE /api/admin/classes/:id
// @desc    Delete class
// @access  Public (temporarily for testing)
router.delete('/classes/:id', async (req, res) => {
  try {
    await Class.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Class deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   POST /api/admin/settings/api-key
// @desc    Generate new API key
// @access  Public (temporarily for testing)
router.post('/settings/api-key', async (req, res) => {
  try {
    const { name } = req.body;
    const key = 'sk_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({
        api: {
          enabled: true,
          rateLimit: 120,
          baseUrl: 'https://api.fittrack.com/v1',
          keys: [{ key, name: name || 'API Key', createdAt: new Date() }]
        }
      });
    } else {
      if (!settings.api) settings.api = { enabled: true, rateLimit: 120, baseUrl: 'https://api.fittrack.com/v1', keys: [] };
      if (!settings.api.keys) settings.api.keys = [];
      settings.api.keys.push({ key, name: name || 'API Key', createdAt: new Date() });
      await settings.save();
    }
    
    res.json({ success: true, data: { key, name: name || 'API Key' } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   DELETE /api/admin/settings/api-key/:key
// @desc    Delete API key
// @access  Public (temporarily for testing)
router.delete('/settings/api-key/:key', async (req, res) => {
  try {
    const settings = await Settings.findOne();
    if (settings && settings.api && settings.api.keys) {
      settings.api.keys = settings.api.keys.filter(k => k.key !== req.params.key);
      await settings.save();
    }
    res.json({ success: true, message: 'API key deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/admin/settings/staff
// @desc    Get all staff members
// @access  Private/Admin
router.get('/settings/staff', protect, authorize('admin'), async (req, res) => {
  try {
    const settings = await Settings.findOne();
    res.json({ success: true, data: settings?.staffMembers || [] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   POST /api/admin/settings/staff
// @desc    Add new staff member with User account
// @access  Private/Admin
router.post('/settings/staff', protect, authorize('admin'), async (req, res) => {
  try {
    const { name, email, role, status } = req.body;
    const bcrypt = require('bcryptjs');
    
    // Check if user already exists
    let user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      // Create User account - ALL staff get admin role
      const defaultPassword = 'Staff@123';
      const hashedPassword = await bcrypt.hash(defaultPassword, 10);
      
      user = await User.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: 'admin' // All staff members get admin access
      });
      
      // Create Profile
      await Profile.create({
        user: user._id,
        name
      });
    }
    
    // Add to Settings staffMembers
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({ staffMembers: [] });
    }
    
    settings.staffMembers.push({ 
      name, 
      email: email.toLowerCase(), 
      role, 
      status, 
      initials, 
      lastActive: 'Never',
      userId: user._id 
    });
    await settings.save();
    
    res.json({ 
      success: true, 
      data: settings.staffMembers,
      message: `✅ Staff added with ADMIN access! Login: ${email} | Password: Staff@123`
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   PUT /api/admin/settings/staff/:id
// @desc    Update staff member and User account
// @access  Public (temporarily)
router.put('/settings/staff/:id', async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { name, email }, { new: true });
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    res.json({ success: true, message: 'User updated successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   DELETE /api/admin/settings/staff/:id
// @desc    Delete User account and Profile
// @access  Public (temporarily)
router.delete('/settings/staff/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    await Profile.deleteOne({ user: req.params.id });
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
