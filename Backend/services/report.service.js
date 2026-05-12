import mongoose from "mongoose";
import Batch from "../models/Batch.js";
import TransferRequest from "../models/TransferRequest.js";

// ✅ HELPER: Ensure stateId is ObjectId
const getStateId = (user) => {
  if (!user.stateId) {
    return null;
  }
  return user.stateId instanceof mongoose.Types.ObjectId
    ? user.stateId
    : new mongoose.Types.ObjectId(user.stateId);
};

// stock report
export const getStockReport = async (query, user) => {
  const { districtId, hospitalId, medicineId } = query;
  const stateId = getStateId(user);

  if (!stateId) {

    return [];
  }

  const match = { stateId };

  if (districtId) match.districtId = districtId;
  if (hospitalId) match.hospitalId = hospitalId;
  if (medicineId) match.medicineId = medicineId;


  // Check total batches in DB
  const totalBatches = await Batch.countDocuments();


  // Get sample batch to see structure
  const sampleBatch = await Batch.findOne({}).lean();


  // Check batches with NO stateId (might be null/undefined)
  const nullStateIdBatches = await Batch.countDocuments({ stateId: null });


  // Check batches with ANY stateId
  const anyStateIdBatches = await Batch.countDocuments({
    stateId: { $exists: true, $ne: null },
  });


  // Check batches matching state
  const matchingBatches = await Batch.countDocuments({
    stateId: stateId.toString(),
  });


  const matchingBatchesObjectId = await Batch.countDocuments({ stateId });


  const data = await Batch.aggregate([
    { $match: match },

    {
      $lookup: {
        from: "medicines",
        localField: "medicine",
        foreignField: "_id",
        as: "medicineData",
      },
    },
    { $unwind: "$medicineData" },

    {
      $lookup: {
        from: "hospitals",
        localField: "hospitalId",
        foreignField: "_id",
        as: "hospital",
      },
    },
    { $unwind: "$hospital" },

    {
      $lookup: {
        from: "districts",
        localField: "districtId",
        foreignField: "_id",
        as: "district",
      },
    },
    { $unwind: "$district" },

    {
      $project: {
        medicine: "$medicineData.medicineName",
        hospital: "$hospital.name",
        district: "$district.name",
        batch: "$batchNumber",
        quantity: "$availableQty",
        expiryDate: 1,
      },
    },
  ]);

  return data;
};

// expiry report
export const getExpiryReport = async (query, user) => {
  const { days = 30 } = query;
  const stateId = getStateId(user);



  const today = new Date();
  const future = new Date();
  future.setDate(today.getDate() + Number(days));

  const data = await Batch.aggregate([
    {
      $match: {
        stateId,
        expiryDate: { $gte: today, $lte: future },
      },
    },

    {
      $lookup: {
        from: "medicines",
        localField: "medicine",
        foreignField: "_id",
        as: "medicineData",
      },
    },
    { $unwind: "$medicineData" },

    {
      $lookup: {
        from: "districts",
        localField: "districtId",
        foreignField: "_id",
        as: "district",
      },
    },
    { $unwind: "$district" },

    {
      $project: {
        medicine: "$medicineData.medicineName",
        quantity: "$availableQty",
        expiryDate: 1,
        district: "$district.name",
      },
    },
  ]);

  return data;
};

// transfer report
export const getTransferReport = async (query, user) => {
  const { status } = query;
  const stateId = getStateId(user);



  const match = {};

  if (status) match.status = status;

  const data = await TransferRequest.aggregate([
    { $match: match },

    {
      $lookup: {
        from: "hospitals",
        localField: "fromHospital",
        foreignField: "_id",
        as: "fromHospitalData",
      },
    },
    { $unwind: "$fromHospitalData" },

    // ✅ CRITICAL: Filter by state
    {
      $match: {
        "fromHospitalData.stateId": stateId,
      },
    },

    {
      $lookup: {
        from: "medicines",
        localField: "medicine",
        foreignField: "_id",
        as: "medicineData",
      },
    },
    { $unwind: "$medicineData" },

    {
      $lookup: {
        from: "hospitals",
        localField: "toHospital",
        foreignField: "_id",
        as: "toHospitalData",
      },
    },
    { $unwind: "$toHospitalData" },

    {
      $project: {
        medicine: "$medicineData.medicineName",
        from: "$fromHospitalData.name",
        to: "$toHospitalData.name",
        quantity: 1,
        status: 1,
        date: "$createdAt",
      },
    },

    { $sort: { date: -1 } },
  ]);

  return data;
};

// shortage report

export const getShortageReport = async (query, user) => {
  const stateId = getStateId(user);

  if (!stateId) {

    return [];
  }

  const threshold = 10; // simple logic

  const data = await Batch.aggregate([
    {
      $match: {
        stateId,
        availableQty: { $lte: threshold },
      },
    },

    {
      $lookup: {
        from: "medicines",
        localField: "medicine",
        foreignField: "_id",
        as: "medicineData",
      },
    },
    { $unwind: "$medicineData" },

    {
      $lookup: {
        from: "hospitals",
        localField: "hospitalId",
        foreignField: "_id",
        as: "hospital",
      },
    },
    { $unwind: "$hospital" },

    {
      $project: {
        medicine: "$medicineData.medicineName",
        hospital: "$hospital.name",
        quantity: "$availableQty",
      },
    },
  ]);

  return data;
};
