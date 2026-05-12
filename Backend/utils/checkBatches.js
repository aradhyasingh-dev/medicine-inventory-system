import mongoose from "mongoose";
import dotenv from "dotenv";
import Batch from "../models/Batch.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);
console.log("✅ DB Connected");

const stateId = "67f1c2440c7ea0c31d452d3a";
const stateIdObjectId = new mongoose.Types.ObjectId(stateId);

console.log("\n=== DATABASE BATCH DIAGNOSTICS ===\n");

// Total batches
const totalBatches = await Batch.countDocuments();
console.log("📦 Total Batches in DB:", totalBatches);

// Get sample batch
const sample = await Batch.findOne({}).lean();
if (sample) {
  console.log("\n📋 Sample Batch:");
  console.log("  _id:", sample._id);
  console.log("  stateId:", sample.stateId);
  console.log("  stateId type:", typeof sample.stateId);
  console.log("  stateId string:", sample.stateId?.toString?.());
  console.log("  hospitalId:", sample.hospitalId);
  console.log("  batchNumber:", sample.batchNumber);
}

// Batches with no stateId
const nullStateBatches = await Batch.countDocuments({ stateId: null });
console.log("\n⚠️ Batches with NULL stateId:", nullStateBatches);

// Batches with any stateId
const anyStateBatches = await Batch.countDocuments({
  stateId: { $exists: true, $ne: null },
});
console.log("✅ Batches with ANY stateId:", anyStateBatches);

// Find batches with the specific stateId (ObjectId)
const withStateIdObjectId = await Batch.countDocuments({
  stateId: stateIdObjectId,
});
console.log("✅ Batches with stateId (ObjectId):", withStateIdObjectId);

// Find batches with the specific stateId (string)
const withStateIdString = await Batch.countDocuments({
  stateId: stateId,
});
console.log("✅ Batches with stateId (string):", withStateIdString);

// Get all stateIds in DB
const allStateIds = await Batch.distinct("stateId");
console.log("\n🔍 All unique stateIds in DB:");
allStateIds.forEach((id) => {
  console.log("  - ", id, "(", typeof id, ")");
});

// Get sample batches for each stateId
if (allStateIds.length > 0) {
  console.log("\n📊 Sample batch for each stateId:");
  for (const id of allStateIds) {
    const batch = await Batch.findOne({ stateId: id }).lean();
    console.log("  StateId:", id?.toString?.() || id);
    console.log(
      "    Batch:",
      batch?.batchNumber,
      "Hospital:",
      batch?.hospitalId,
    );
  }
}

console.log("\n=== END DIAGNOSTICS ===\n");

process.exit();
