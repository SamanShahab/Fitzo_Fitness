const express = require('express');
const router = express.Router();
const Exercise = require('../models/Exercise');

const authMiddleware = require('../middleware/auth');
const auth = typeof authMiddleware === 'function' ? authMiddleware : (authMiddleware.auth || authMiddleware.protect);

// @route   POST api/exercises
// @desc    Add a new exercise
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const {
      name,
      targetMuscle,
      difficulty,
      sets,
      reps,
      duration,
      rest,
      weight,
      calories,
      instructions,
      imageUrl,
      status,
      type,
      equipment
    } = req.body;

    // Create new exercise
    const exercise = new Exercise({
      user: req.user.id,
      name,
      targetMuscle,
      difficulty,
      sets,
      reps,
      duration,
      rest,
      weight,
      calories,
      instructions,
      imageUrl,
      status: status || 'Not Started',
      type: type || 'strength',
      equipment: equipment || []
    });

    const newExercise = await exercise.save();
    
    res.status(201).json({
      success: true,
      data: newExercise
    });
  } catch (error) {
    console.error('Error adding exercise:', error);
    res.status(400).json({
      success: false,
      message: 'Error adding exercise',
      error: error.message
    });
  }
});

// @route   GET api/exercises
// @desc    Get all exercises with optional filtering
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { 
      targetMuscle, 
      difficulty, 
      status, 
      type, 
      search,
      page = 1,
      limit = 10
    } = req.query;

    // Build filter object
    const filter = { user: req.user.id };
    
    if (targetMuscle) filter.targetMuscle = targetMuscle;
    if (difficulty) filter.difficulty = difficulty;
    if (status) filter.status = status;
    if (type) filter.type = type;
    if (search) filter.name = { $regex: search, $options: 'i' };

    // Get total count for pagination
    const total = await Exercise.countDocuments(filter);
    
    // Get exercises with pagination
    const exercises = await Exercise.find(filter)
      .sort({ name: 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('-__v');

    res.status(200).json({
      success: true,
      data: exercises,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalExercises: total,
        hasNextPage: page < Math.ceil(total / limit),
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    console.error('Error fetching exercises:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching exercises',
      error: error.message
    });
  }
});

// @route   GET api/exercises/:id
// @desc    Get exercise by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const exercise = await Exercise.findById(req.params.id);
    
    if (!exercise) {
      return res.status(404).json({
        success: false,
        message: 'Exercise not found'
      });
    }

    res.status(200).json({
      success: true,
      data: exercise
    });
  } catch (error) {
    console.error('Error fetching exercise:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid exercise ID'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error fetching exercise',
      error: error.message
    });
  }
});

// @route   PUT api/exercises/:id
// @desc    Update exercise
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const {
      name,
      targetMuscle,
      difficulty,
      sets,
      reps,
      duration,
      rest,
      weight,
      calories,
      instructions,
      imageUrl,
      status,
      type,
      equipment
    } = req.body;

    const exercise = await Exercise.findById(req.params.id);
    
    if (!exercise) {
      return res.status(404).json({
        success: false,
        message: 'Exercise not found'
      });
    }

    // Update fields
    const updateData = {
      name: name || exercise.name,
      targetMuscle: targetMuscle || exercise.targetMuscle,
      difficulty: difficulty || exercise.difficulty,
      sets: sets || exercise.sets,
      reps: reps || exercise.reps,
      duration: duration || exercise.duration,
      rest: rest || exercise.rest,
      weight: weight || exercise.weight,
      calories: calories || exercise.calories,
      instructions: instructions || exercise.instructions,
      imageUrl: imageUrl || exercise.imageUrl,
      status: status || exercise.status,
      type: type || exercise.type,
      equipment: equipment || exercise.equipment
    };

    const updatedExercise = await Exercise.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: updatedExercise
    });
  } catch (error) {
    console.error('Error updating exercise:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid exercise ID'
      });
    }
    res.status(400).json({
      success: false,
      message: 'Error updating exercise',
      error: error.message
    });
  }
});

// @route   DELETE api/exercises/:id
// @desc    Delete exercise
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const exercise = await Exercise.findById(req.params.id);
    
    if (!exercise) {
      return res.status(404).json({
        success: false,
        message: 'Exercise not found'
      });
    }

    await Exercise.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Exercise deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting exercise:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        message: 'Invalid exercise ID'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error deleting exercise',
      error: error.message
    });
  }
});

// @route   GET api/exercises/stats
// @desc    Get exercise statistics
// @access  Private
router.get('/stats', auth, async (req, res) => {
  try {
    const stats = await Exercise.getExerciseStats();
    
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching exercise stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching exercise statistics',
      error: error.message
    });
  }
});

// @route   GET api/exercises/popular
// @desc    Get popular exercises
// @access  Private
router.get('/popular', auth, async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const popularExercises = await Exercise.getPopularExercises(parseInt(limit));
    
    res.status(200).json({
      success: true,
      data: popularExercises
    });
  } catch (error) {
    console.error('Error fetching popular exercises:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching popular exercises',
      error: error.message
    });
  }
});

// @route   GET api/exercises/filter/:muscle
// @desc    Get exercises by target muscle
// @access  Private
router.get('/filter/:muscle', auth, async (req, res) => {
  try {
    const { muscle } = req.params;
    const { difficulty, status } = req.query;
    
    const filter = { targetMuscle: muscle };
    if (difficulty) filter.difficulty = difficulty;
    if (status) filter.status = status;
    
    const exercises = await Exercise.getFilteredExercises(filter);
    
    res.status(200).json({
      success: true,
      data: exercises
    });
  } catch (error) {
    console.error('Error fetching exercises by muscle:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching exercises by muscle',
      error: error.message
    });
  }
});

module.exports = router;