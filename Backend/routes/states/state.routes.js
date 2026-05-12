import express from "express";
import { getStateDashboard } from "../../controllers/state/stateDashboard.controller.js";

import { getStateInventory } from "../../controllers/state/stateInventory.controller.js";

import {
  approveTransfer,
  rejectTransfer,
} from "../../controllers/transferController.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";

// import {protect} from "../../middlewares/authMiddleware.js"
// import { allowRoles } from "../../../middlewares/role.middleware.js";
import { checkRole } from "../../middlewares/role.middleware.js";

const router = express.Router();

//  dashboard
router.get(
  "/dashboard",
  authMiddleware,
  // protect,
  // allowRoles("state_admin", "state_inventory", "state_approver"),
  // checkRole("state_admin", "state_inventory_officer", "state_approver"),
  getStateDashboard,
);

//  inventory
router.get(
  "/inventory",
  authMiddleware,
  //   protect,
  // allowRoles("state_inventory"),
  // checkRole("state_inventory_officer"),
  getStateInventory,
);

// approval
router.post(
  "/approve/:id",
  authMiddleware,
  //   protect,
    // allowRoles("state_approver"),
  // checkRole("state_approver"),
  approveTransfer,
);

router.post(
  "/reject/:id",
  authMiddleware,
  //   protect,
    // allowRoles("state_approver"),
  // checkRole("state_approver"),
  rejectTransfer,
);

export default router;
