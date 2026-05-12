import mongoose from "mongoose";
import dotenv from "dotenv";
import Batch from "../models/Batch.js";
import Medicine from "../models/Medicine.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);
console.log("✅ DB Connected");

const stateId = new mongoose.Types.ObjectId("67f1c2440c7ea0c31d452d3a");

console.log("\n=== BATCH & MEDICINE DIAGNOSTICS ===\n");

// Total medicines
const totalMedicines = await Medicine.countDocuments();
console.log("💊 Total Medicines in DB:", totalMedicines);

// Get all medicine IDs
const allMedicineIds = await Medicine.find({}, { _id: 1 }).lean();
console.log(
  "📋 Medicine IDs:",
  allMedicineIds.map((m) => m._id.toString()),
);

// Get a batch with stateId
const batchWithState = await Batch.findOne({ stateId }).lean();
console.log("\n📦 Sample Batch with stateId:");
console.log("  _id:", batchWithState?._id);
console.log("  stateId:", batchWithState?.stateId);
console.log("  medicineId:", batchWithState?.medicineId);
console.log("  hospitalId:", batchWithState?.hospitalId);
console.log("  districtId:", batchWithState?.districtId);

if (batchWithState?.medicineId) {
  const medicine = await Medicine.findById(batchWithState.medicineId).lean();
  console.log("\n✅ Medicine found:", medicine?.name);
  if (!medicine) {
    console.log(
      "❌ ERROR: Medicine not found for medicineId:",
      batchWithState.medicineId,
    );
  }
}

// Check batches with missing medicineId
const batchesNoMedicine = await Batch.countDocuments({
  stateId,
  medicineId: { $exists: false },
});
console.log("\n⚠️ Batches with missing medicineId:", batchesNoMedicine);

// Check batches with null medicineId
const batchesNullMedicine = await Batch.countDocuments({
  stateId,
  medicineId: null,
});
console.log("⚠️ Batches with null medicineId:", batchesNullMedicine);

// Check batches with valid medicineId
const batchesWithMedicine = await Batch.countDocuments({
  stateId,
  medicineId: { $exists: true, $ne: null },
});
console.log("✅ Batches with medicineId:", batchesWithMedicine);

// Check if all medicineIds in batches exist in medicines collection
const batchMedicines = await Batch.distinct("medicineId", { stateId });
console.log("\n🔍 Unique medicineIds in batches:", batchMedicines.length);

let missingMedicines = 0;
for (const medId of batchMedicines) {
  const exists = await Medicine.findById(medId);
  if (!exists) {
    console.log("❌ Missing medicine:", medId);
    missingMedicines++;
  }
}
console.log("📊 Missing medicine records:", missingMedicines);

console.log("\n=== END DIAGNOSTICS ===\n");

process.exit();
