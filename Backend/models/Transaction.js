import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["TRANSFER_DISPATCH", "TRANSFER_RECEIPT"],
    required: true
  },

  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital"
  },

  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine"
  },

  quantity: Number,

  fromHospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital"
  },

  toHospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital"
  },

  relatedRequestId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "TransferRequest"
  }

}, { timestamps: true });

export default mongoose.model("Transaction", transactionSchema);