import Batch from "../models/Batch.js";
import Inventory from "../models/Inventory.js";
import { logAudit } from "../utils/auditLogger.js";

// Create batch
export const createBatch = async (req, res) => {
  try {

    const batch = await Batch.create(req.body);

    // 🔥 inventory duplicate fix
    const existingInventory = await Inventory.findOne({
      hospitalId: req.body.currentHospital,
      medicineId: req.body.medicine,
      
        
    });

    if (existingInventory) {
      existingInventory.quantity += req.body.availableQty;
      existingInventory.expiryDate = req.body.expiryDate;
       existingInventory.batchNumber = req.body.batchNumber; 
      await existingInventory.save();
    } else {
      await Inventory.create({
        hospitalId: req.body.currentHospital,
        medicineId: req.body.medicine,
         batchNumber: req.body.batchNumber, 
        quantity: req.body.availableQty,
        expiryDate: req.body.expiryDate
      });
    }

    res.status(201).json(batch);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all batches
export const getBatches = async (req, res) => {
  try {

    const batches = await Batch.find()
      .populate("medicine")
      .populate("stateId")
      .populate("districtId")
      .populate("hospitalId");

    res.json(batches);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};