import mongoose from "mongoose";

const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  weight: Number,
  bodyFat: Number,
  muscleMass: Number,
  notes: String,
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Progress", progressSchema);
