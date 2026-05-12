import mongoose from "mongoose";
import dotenv from "dotenv";
import { faker } from "@faker-js/faker";

// ✅ MODELS (fix paths if needed)
import District from "../models/District.js";
import Hospital from "../models/Hospital.js";
import Medicine from "../models/Medicine.js";
import Batch from "../models/Batch.js";
import StockTransaction from "../models/StockTransaction.js";
import TransferRequest from "../models/TransferRequest.js";
import User from "../models/User.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);
console.log("DB Connected");

// ✅ YOUR STATE ID
const stateId = new mongoose.Types.ObjectId("67f1c2440c7ea0c31d452d3a");

// ---------------- CONFIG ----------------
const NUM_DISTRICTS = 5;
const HOSPITALS_PER_DISTRICT = 3;
const TRANSACTIONS_PER_HOSPITAL = 8;

// ---------------- CLEAN OLD DATA ----------------
await District.deleteMany({ stateId });
await Hospital.deleteMany({ stateId });
// remove only batches for this state to be safe
await Batch.deleteMany({ stateId });
await Medicine.deleteMany({});
await StockTransaction.deleteMany({ stateId });
await TransferRequest.deleteMany({});

console.log("Old Data Cleared");

// ---------------- SEED DISTRICTS ----------------
const districts = [];

for (let i = 0; i < NUM_DISTRICTS; i++) {
  districts.push({
    name: faker.location.city(),
    stateId,
  });
}

const createdDistricts = await District.insertMany(districts);
console.log("Districts Seeded");

// ---------------- SEED HOSPITALS ----------------
let hospitals = [];

for (const district of createdDistricts) {
  for (let i = 0; i < HOSPITALS_PER_DISTRICT; i++) {
    hospitals.push({
      name: faker.company.name() + " Hospital",
      stateId,
      districtId: district._id,
    });
  }
}

const createdHospitals = await Hospital.insertMany(hospitals);
console.log("Hospitals Seeded");

// ---------------- SEED MEDICINES ----------------
const medicineNames = [
  "Paracetamol",
  "Ibuprofen",
  "Amoxicillin",
  "Cetrizine",
  "Metformin",
  "Aspirin",
  "Azithromycin",
];

const medicines = await Medicine.insertMany(
  medicineNames.map((name, index) => ({
    medicineName: name, // ✅ REQUIRED FIELD
    medicineCode: `MED-${index + 1}`, // ✅ REQUIRED FIELD
  })),
);
console.log("Medicines Seeded");

// ---------------- SEED BATCHES ----------------
let batches = [];

// Create batches per hospital so inventory is hospital/district/state scoped
for (const hospital of createdHospitals) {
  for (const med of medicines) {
    const numBatches = faker.number.int({ min: 1, max: 3 });
    for (let i = 0; i < numBatches; i++) {
      const received = faker.number.int({ min: 20, max: 500 });
      batches.push({
        medicine: med._id,
        batchNumber: faker.string.alphanumeric(8),
        expiryDate: faker.date.soon({
          days: faker.number.int({ min: 30, max: 540 }),
        }),
        receivedQty: received,
        availableQty: received,
        stateId,
        districtId: hospital.districtId,
        hospitalId: hospital._id,
        storageLocation: faker.location.streetAddress(),
        dateOfReceipt: faker.date.past(),
      });
    }
  }
}

const createdBatches = await Batch.insertMany(batches);
console.log("Batches Seeded");

// ---------------- SEED STOCK TRANSACTIONS ----------------
let transactions = [];

for (const hospital of createdHospitals) {
  for (let i = 0; i < TRANSACTIONS_PER_HOSPITAL; i++) {
    // pick a batch that belongs to this hospital
    const hospitalBatches = createdBatches.filter(
      (b) => String(b.hospitalId) === String(hospital._id),
    );
    const randomBatch = faker.helpers.arrayElement(
      hospitalBatches.length ? hospitalBatches : createdBatches,
    );

    // map short codes to model enum values
    const shortType = faker.helpers.arrayElement(["IN", "OUT", "TRANSFER"]);
    const transactionTypeMap = {
      IN: "INWARD",
      OUT: "OUTWARD",
      TRANSFER: "TRANSFER",
    };

    const statusMap = {
      pending: "PENDING",
      approved: "APPROVED",
    };

    const chosenStatus = faker.helpers.arrayElement(["pending", "approved"]);

    transactions.push({
      transactionType: transactionTypeMap[shortType] || "TRANSFER",

      medicine: randomBatch.medicine, // ✅ ObjectId
      batch: randomBatch._id, // ✅ ObjectId

      quantity: faker.number.int({ min: 10, max: 200 }),

      stateId,
      districtId: hospital.districtId,
      hospitalId: hospital._id,

      status: statusMap[chosenStatus] || "PENDING",

      createdAt: faker.date.past(),
    });
  }
}

await StockTransaction.insertMany(transactions);
console.log("Stock Transactions Seeded");

// ✅ SEED TRANSFER REQUESTS (for reports)
console.log("Seeding Transfer Requests...");

const statePrincipal =
  (await User.findOne({ stateId, role: "state_admin" })) ||
  (await User.findOne({ stateId }));

const transfers = [];
const transferStatuses = [
  "PENDING",
  "APPROVED",
  "REJECTED",
  "DISPATCHED",
  "COMPLETED",
];

for (let i = 0; i < 15; i++) {
  const fromHospital = faker.helpers.arrayElement(createdHospitals);
  const toHospital = faker.helpers.arrayElement(
    createdHospitals.filter(
      (h) => h._id.toString() !== fromHospital._id.toString(),
    ),
  );
  const medicine = faker.helpers.arrayElement(medicines);

  transfers.push({
    medicine: medicine._id,
    quantity: faker.number.int({ min: 10, max: 100 }),
    fromHospital: fromHospital._id,
    toHospital: toHospital._id,
    status: faker.helpers.arrayElement(transferStatuses),
    hospitalApproved: faker.datatype.boolean(),
    districtApproved: faker.datatype.boolean(),
    requestedBy: statePrincipal?._id || new mongoose.Types.ObjectId(),
    emergency: faker.datatype.boolean({ probability: 0.2 }),
    createdAt: faker.date.past({ years: 1 }),
  });
}

await TransferRequest.insertMany(transfers);
console.log("Transfer Requests Seeded");

// ---------------- DONE ----------------
console.log("✅ Advanced Seeding Completed Successfully");
process.exit();
