import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  googleId: String,
  profilePic: String,
  goals: String,
  role: { type: String, default: "user" }, // user, trainer, admin
  subscriptionPlan: { type: mongoose.Schema.Types.Mixed, default: null }, // Store subscription plan details
  streak: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("User", userSchema);
