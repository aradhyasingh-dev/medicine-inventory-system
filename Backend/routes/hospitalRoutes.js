import express from "express";
import { createHospital, getHospitals } from "../controllers/hospitalController.js";

const router = express.Router();

router.post("/", createHospital);
router.get("/", getHospitals);

export default router;