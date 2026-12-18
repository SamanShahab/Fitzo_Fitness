import express from "express";
import protect from "../middleware/authMiddleware.js";
import { addNutrition, getNutrition, aiMealPlan } from "../controllers/nutritionController.js";

const router = express.Router();

router.post("/", protect, addNutrition);
router.get("/", protect, getNutrition);
router.post("/ai/meal", protect, aiMealPlan);

export default router;
