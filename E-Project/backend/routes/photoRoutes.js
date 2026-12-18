import express from "express";
import protect from "../middleware/authMiddleware.js";
import { uploadPhoto, getPhotos } from "../controllers/photoController.js";

const router = express.Router();

router.post("/", protect, uploadPhoto);
router.get("/", protect, getPhotos);

export default router;
