import express from "express";
import {
  createTransferRequest,
  hospitalApprove,
  districtApprove,
  dispatchTransfer,
  receiveTransfer,
  getTransferRequests,
  getDistrictTransfers,
  approveTransfer,
  getAllStateTransfers,
  rejectTransfer,
  getStateTransfers,
} from "../controllers/transferController.js";

import { protect, authorize } from "../middlewares/authMiddleware.js";

const router = express.Router();

// 🔹 Create transfer request
router.post(
  "/",
  protect,
  authorize([], ["hospital_admin", "pharmacist"]),
  createTransferRequest,
);

// 🔥 Hospital approve (NEW)
router.put(
  "/hospital-approve/:id",
  protect,
  authorize([], ["hospital_admin"]),
  hospitalApprove,
);

// 🔥 District approve (NEW)
router.put(
  "/district-approve/:id",
  protect,
  authorize([], ["district_admin", "state_admin"]),
  districtApprove,
);

// 🔹 Dispatch
router.put(
  "/dispatch/:id",
  protect,
  authorize([], ["hospital_admin", "pharmacist"]),
  dispatchTransfer,
);

// 🔹 Receive
router.put(
  "/receive/:id",
  protect,
  authorize([], ["hospital_admin", "pharmacist"]),
  receiveTransfer,
);

// 🔥 STATE APPROVE
router.put(
  "/approve/:id",
  protect,
  authorize([], ["state_admin", "state_approver"]),
  approveTransfer,
);

// 🔥 STATE REJECT
router.put(
  "/reject/:id",
  protect,
  authorize([], ["state_admin", "state_approver"]),
  rejectTransfer,
);

router.get(
  "/district-transfers",
  protect,
  authorize([], ["district_admin"]),
  getDistrictTransfers,
);

router.get(
  "/state-transfers",
  protect,
  authorize([], ["state_admin", "state_approver"]),
  getStateTransfers,
);

router.get(
  "/state-transfers/all",
  protect,
  authorize([], ["state_admin", "state_approver"]),
  getAllStateTransfers,
);

// 🔹 Get all
router.get("/", protect, getTransferRequests);

export default router;
