import express from "express";
import protect from "../middleware/authMiddleware.js";
import { getSubscription, upgradeSubscription } from "../controllers/subscriptionController.js";

const router = express.Router();

router.get("/", protect, getSubscription);
router.post("/upgrade", protect, upgradeSubscription);

export default router;
