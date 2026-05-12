import express from "express";
import { createDistrict, getDistricts } from "../controllers/districtController.js";
import { protect, authorize } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ✅ Create District (secured)
router.post(
  "/",
  protect,
  authorize(["CREATE_DISTRICT"]),
  createDistrict
);

router.get("/", getDistricts);
export default router;