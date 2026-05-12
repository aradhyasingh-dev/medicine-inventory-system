import express from "express";
import { createBatch, getBatches } from "../controllers/batchController.js";
import { protect, authorize } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Create Batch (Hospital level users)
router.post(
  "/",
  protect,
  authorize("hospital_admin", "pharmacist"),
  createBatch
);

// Get Batches (All logged-in users)
router.get(
  "/",
    getBatches
);

export default router;