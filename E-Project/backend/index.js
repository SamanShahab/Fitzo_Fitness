import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import workoutRoutes from "./routes/workoutRoutes.js";
import nutritionRoutes from "./routes/nutritionRoutes.js";
import progressRoutes from "./routes/progressRoutes.js";
import badgeRoutes from "./routes/badgeRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import moodRoutes from "./routes/moodRoutes.js";
import photoRoutes from "./routes/photoRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import cors from "cors";
import faceRoutes from "./routes/faceRoutes.js";
import subscriptionRoutes from "./routes/subscriptionRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/workouts", workoutRoutes);
app.use("/api/nutrition", nutritionRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/badges", badgeRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/moods", moodRoutes);
app.use("/api/photos", photoRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/face", faceRoutes);
app.use("/api/subscription", subscriptionRoutes);

app.get("/", (req, res) => res.send("FtizoFitness API Running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



