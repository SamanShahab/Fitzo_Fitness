import mongoose from "mongoose";

const workoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  exercise: String,
  sets: Number,
  reps: Number,
  weight: Number,
  notes: String,
  category: String,
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Workout", workoutSchema);
