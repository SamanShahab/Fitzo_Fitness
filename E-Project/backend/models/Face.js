import mongoose from "mongoose";

const faceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  faceDescriptor: [Number],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Face", faceSchema);
