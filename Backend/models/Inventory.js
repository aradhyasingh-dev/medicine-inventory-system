import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({

  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital",
    required: true
  },

  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine",
    required: true
  },

  batchNumber: {
    type: String,
    required: true
  },

  expiryDate: {
    type: Date,
    required: true
  },

  quantity: {
    type: Number,
    required: true
  }

}, { timestamps: true });

export default mongoose.model("Inventory", inventorySchema);