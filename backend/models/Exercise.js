const mongoose = require('mongoose');

const ExerciseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please add an exercise name'],
    trim: true
  },
  target: {
    type: String,
    default: ''
  },
  targetMuscle: {
    type: String,
    required: [true, 'Please add a target muscle']
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced', 'Beginner', 'Intermediate', 'Advanced'],
    default: 'intermediate'
  },
  sets: {
    type: Number,
    default: 3
  },
  reps: {
    type: Number,
    default: 10
  },
  duration: {
    type: Number,
    default: null
  },
  rest: {
    type: Number,
    default: 60
  },
  weight: {
    type: Number,
    default: null
  },
  calories: {
    type: Number,
    default: null
  },
  demoVideo: {
    type: String,
    default: ''
  },
  instructions: {
    type: String,
    default: ''
  },
  imageUrl: {
    type: String
  },
  status: {
    type: String,
    enum: ['Not Started', 'Inprogress', 'Completed', 'Skipped'],
    default: 'Not Started'
  },
  type: {
    type: String,
    default: 'strength'
  },
  equipment: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Exercise', ExerciseSchema);