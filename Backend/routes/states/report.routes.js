import express from "express";
import {
  getStockReport,
  getExpiryReport,
  getTransferReport,
  getShortageReport,
} from "../../controllers/state/report.controller.js";

import { protect } from "../../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/stock", protect, getStockReport);
router.get("/expiry", protect, getExpiryReport);
router.get("/transfers", protect, getTransferReport);
router.get("/shortage", protect, getShortageReport);

export default router;
