const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: String,
    required: true
  },
  workoutId: {
    type: String,
    required: true
  },
  workoutName: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: 0
  },
  calories: {
    type: Number,
    default: 0
  },
  completed: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

scheduleSchema.index({ user: 1, date: 1 });

module.exports = mongoose.model('Schedule', scheduleSchema);
