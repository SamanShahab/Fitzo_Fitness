import express from "express";
import protect from "../middleware/authMiddleware.js";
import { addWorkout, getWorkouts, deleteWorkout, aiWorkoutSuggestion } from "../controllers/workoutController.js";

const router = express.Router();

router.post("/", protect, addWorkout);
router.get("/", protect, getWorkouts);
router.delete("/:id", protect, deleteWorkout);
router.post("/ai/suggest", protect, aiWorkoutSuggestion);

export default router;
