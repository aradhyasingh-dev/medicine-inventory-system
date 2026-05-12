import mongoose from "mongoose";

const transferRequestSchema = new mongoose.Schema(
  {
    // 🔹 What medicine
    medicine: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Medicine",
      required: true,
    },

    // 🔹 Quantity required
    quantity: {
      type: Number,
      required: true,
    },

    // 🔹 From (Requestor Hospital)
    fromHospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    // 🔹 To (System selected hospital)
    toHospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      required: true,
    },

    // 🔹 Status Flow
    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "DISPATCHED", "COMPLETED"],
      default: "PENDING",
    },

    // 🔥 Approval Tracking (IMPORTANT)
    hospitalApproved: {
      type: Boolean,
      default: false,
    },

    districtApproved: {
      type: Boolean,
      default: false,
    },

    // state approval
    stateApproved: {
      type: Boolean,
      default: false,
    },

    // 🔹 Who created request
    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 🔹 Who approved (tracking)
    approvedByHospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    approvedByDistrict: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // state approval tracking
    approvedByState: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // 🔹 Dispatch & Receive tracking
    dispatchDate: Date,
    receivedDate: Date,

    // 🔹 Optional
    remarks: String,

    emergency: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export default mongoose.model("TransferRequest", transferRequestSchema);