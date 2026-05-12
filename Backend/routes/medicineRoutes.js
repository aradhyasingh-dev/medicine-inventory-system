import express from "express";
import { createMedicine, getMedicines } from "../controllers/MedicineController.js";
import { protect, authorize } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Create Medicine (Central Admin only)
router.post(
  "/",
  protect,
  authorize("central_admin"),
  createMedicine
);

// Get Medicines (Anyone can view)
router.get(
  "/",
  getMedicines
);

export default router;