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
    type: mongoose.Schema.Types.Mixed
  },
  duration: {
    type: Number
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
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please add workout name'],
    trim: true
  },
  type: {
    type: String,
    enum: ['cardio', 'strength', 'hiit', 'yoga', 'cycling', 'pilates'],
    default: 'cardio'
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  duration: {
    type: Number,
    default: 45
  },
  calories: {
    type: Number,
    default: 350
  },
  description: {
    type: String,
    default: ''
  },
  goal: {
    type: String,
    default: 'General'
  },
  date: {
    type: Date,
    default: Date.now
  },
  totalDuration: {
    type: Number,
    default: 0
  },
  totalCalories: {
    type: Number,
    default: 0
  },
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
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

workoutSchema.index({ user: 1, date: -1 });
workoutSchema.index({ user: 1, status: 1 });
workoutSchema.index({ user: 1, goal: 1 });
workoutSchema.index({ user: 1, totalCalories: -1 });

module.exports = mongoose.model('WorkoutNew', workoutSchema);