import express from "express";
import protect from "../middleware/authMiddleware.js";
import { addMood, getMoods } from "../controllers/moodController.js";

const router = express.Router();

router.post("/", protect, addMood);
router.get("/", protect, getMoods);

export default router;
