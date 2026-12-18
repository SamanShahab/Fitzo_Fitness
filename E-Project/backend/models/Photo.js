import mongoose from "mongoose";

const photoSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  imageUrl: String,
  caption: String,
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Photo", photoSchema);
