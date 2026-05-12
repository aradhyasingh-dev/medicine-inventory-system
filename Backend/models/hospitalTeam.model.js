// models/hospitalTeam.model.js

import mongoose from "mongoose";

const hospitalTeamSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    phoneNumber: {
      type: String,
      required: true
    },


    password: {
      type: String,
      required: true
    },
    resetToken: {
  type: String
},
resetTokenExpiry: {
  type: Date
},

    role: {
      type: String,
      enum: [
        "HOSPITAL_ADMIN",
        "MEDICAL_SUPERINTENDENT",
        "STORE_MANAGER",
        "PHARMACIST",
        "AUDITOR",
        "CENTRAL_ADMIN"
      ],
      required: true
    },
    resetToken: String,
resetTokenExpiry: Date,

    // 🔥 NEW
    permissions: [{ type: String }],

    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref:"Hospital",
      required: false
    }
  },
  { timestamps: true }
);

// 👉 email + hospital unique
hospitalTeamSchema.index({ email: 1, hospitalId: 1 }, { unique: true });

// 👉 phone + hospital unique
hospitalTeamSchema.index({ phoneNumber: 1, hospitalId: 1 }, { unique: true });

export default mongoose.model("HospitalTeam", hospitalTeamSchema);