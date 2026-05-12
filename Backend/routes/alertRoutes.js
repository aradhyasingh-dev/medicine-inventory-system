import express from "express";
import {
  getNearExpiryAlerts,
  getExpiredAlerts,
  getPendingTransferAlerts
} from "../controllers/alertController.js";

const router = express.Router();

router.get("/near-expiry", getNearExpiryAlerts);
router.get("/expired", getExpiredAlerts);
router.get("/pending-transfers", getPendingTransferAlerts);

export default router;