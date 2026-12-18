const express = require('express');
const router = express.Router();
const Workout = require('../models/Workout');
const { protect } = require('../middleware/auth');

// @route   POST api/workouts
// @desc    Create a new workout
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const workout = await Workout.create({
      ...req.body,
      user: req.user.id
    });

    res.status(201).json({
      success: true,
      data: workout
    });
  } catch (error) {
    console.error('Error creating workout:', error);
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
});

// @route   GET api/workouts
// @desc    Get all workouts for user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user.id }).sort({ date: -1 });
    res.json({ success: true, data: workouts });
  } catch (error) {
    console.error('Error fetching workouts:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   PATCH api/workouts/:id
// @desc    Update workout status
// @access  Private
router.patch('/:id', protect, async (req, res) => {
  try {
    const workout = await Workout.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { $set: req.body },
      { new: true }
    );
    
    if (!workout) {
      return res.status(404).json({ success: false, message: 'Workout not found' });
    }
    
    res.json({ success: true, data: workout });
  } catch (error) {
    console.error('Error updating workout:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;
