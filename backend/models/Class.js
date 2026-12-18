const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  difficulty: String,
  date: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  instructor: { type: String, required: true },
  room: { type: String, required: true },
  maxCapacity: { type: Number, default: 30 },
  booked: { type: Number, default: 0 },
  waitlistSize: { type: Number, default: 10 },
  description: String,
  equipment: [String],
  recurring: { type: Boolean, default: false },
  recurringType: String,
  recurringEndDate: String,
  icon: String,
  color: String,
  videoLink: String
}, { timestamps: true });

module.exports = mongoose.model('Class', classSchema);
