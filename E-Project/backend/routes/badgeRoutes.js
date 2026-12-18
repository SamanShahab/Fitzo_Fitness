import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getBadges, awardBadge } from "../controllers/badgeController.js";

const router = express.Router();

router.get("/", protect, getBadges);
router.post("/", protect, awardBadge);

export default router;
