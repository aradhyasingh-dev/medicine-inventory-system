import mongoose from "mongoose";

const districtSchema = new mongoose.Schema(
{
  name: {
    type: String,
    required: true,
    unique: true   
  },

  stateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "State",
    required: true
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

const District = mongoose.model("District", districtSchema);

export default District;