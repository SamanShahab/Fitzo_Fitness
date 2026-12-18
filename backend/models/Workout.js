const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  sets: {
    type: Number
  },
  reps: {
    type: mongoose.Schema.Types.Mixed // Can be string "10" or number
  },
  duration: {
    type: Number // seconds
  },
  rest: {
    type: Number
  },
  targetMuscle: {
    type: String
  },
  icon: {
    type: String
  },
  caloriesPerSet: {
    type: Number
  },
  caloriesPerMin: {
    type: Number
  }
});

const workoutSchema = new mongoose.Schema({
  // Reference to User
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Workout Information
  name: {
    type: String,
    required: [true, 'Please add workout name'],
    trim: true
  },
  
  goal: {
    type: String,
    default: 'General'
  },
  
  // Workout Date
  date: {
    type: Date,
    default: Date.now
  },
  
  // Workout Details
  totalDuration: {
    type: Number,
    default: 0
  },
  
  // Calories Burned
  totalCalories: {
    type: Number,
    default: 0
  },
  
  // Exercises Array
  exercises: {
    type: [exerciseSchema]
  },
  
  status: {
    type: String,
    default: 'Pending'
  },
  
  progress: {
    type: Number,
    default: 0
  },
  
  // Metadata
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient querying by user and date
workoutSchema.index({ user: 1, date: -1 });
workoutSchema.index({ user: 1, status: 1 });
workoutSchema.index({ user: 1, goal: 1 });
workoutSchema.index({ user: 1, totalCalories: -1 });

module.exports = mongoose.model('Workout', workoutSchema);
