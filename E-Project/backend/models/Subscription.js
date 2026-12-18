import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  tier: { type: String, enum: ["Free", "Pro", "Premium"], default: "Free" },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date },
  active: { type: Boolean, default: true },
  stripeSessionId: String // optional for Stripe
});

export default mongoose.model("Subscription", subscriptionSchema);
