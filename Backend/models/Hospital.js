import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true
  },

  districtId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "District",
    required: true
  },

  stateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "State",
    required: true
  },

  address: {
    type: String
  },

  status: {
    type: Boolean,
    default: true
  }
},
{
  timestamps: true
}
);

const Hospital = mongoose.model("Hospital", hospitalSchema);

export default Hospital;