import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    resetToken: {
      type: String,
    },

    resetTokenExpire: {
      type: Date,
    },

    role: {
      type: String,
      enum: [
        "central_admin",
        "district_admin",
        "hospital_admin",
        "pharmacist",
        // STATE
        "state_admin",
        "state_inventory_officer",
        "state_approver",
      ],
      required: true,
    },

    stateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "State",
    },

    districtId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "District",
    },

    hospitalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
    },

    status: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

export default User;