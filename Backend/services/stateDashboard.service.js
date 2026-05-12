// import Batch from "../models/Batch.js";
// import District from "../models/District.js";
// import Hospital from "../models/Hospital.js";
// import TransferRequest from "../models/TransferRequest.js";

// export const getDashboard = async (stateId) => {
//   // total districts
//   const totalDistricts = await District.countDocuments({ stateId });

//   // total hospitals
//   const totalHospitals = await Hospital.countDocuments({ stateId });

//   // total stock
//   const stockAgg = await Batch.aggregate([
//     { $match: { stateId } },
//     {
//       $group: {
//         _id: null,
//         totalStock: { $sum: "$availableQty" },
//       },
//     },
//   ]);

//   const totalStock = stockAgg[0]?.totalStock || 0;

//   // pending approvals (state level)
//   const pendingApprovals = await TransferRequest.countDocuments({
//     districtApproved: true,
//     status: "PENDING",
//   });

//   // near expiry
//   const today = new Date();
//   const next30 = new Date();
//   next30.setDate(today.getDate() + 30);

//   const nearExpiry = await Batch.countDocuments({
//     stateId,
//     expiryDate: { $lte: next30, $gte: today },
//   });

//   // district-wise chart
//   const chart = await Batch.aggregate([
//     { $match: { stateId } },
//     {
//       $group: {
//         _id: "$districtId",
//         totalStock: { $sum: "$availableQty" },
//       },
//     },
//     {
//       $lookup: {
//         from: "districts",
//         localField: "_id",
//         foreignField: "_id",
//         as: "district",
//       },
//     },
//     { $unwind: "$district" },
//     {
//       $project: {
//         district: "$district.name",
//         totalStock: 1,
//       },
//     },
//   ]);

//   // hospital-wise chart (include hospital name and status)
//   const hospitalChart = await Batch.aggregate([
//     { $match: { stateId } },
//     {
//       $group: {
//         _id: "$hospitalId",
//         totalStock: { $sum: "$availableQty" },
//       },
//     },
//     {
//       $lookup: {
//         from: "hospitals",
//         localField: "_id",
//         foreignField: "_id",
//         as: "hospital",
//       },
//     },
//     { $unwind: { path: "$hospital", preserveNullAndEmptyArrays: true } },
//     {
//       $lookup: {
//         from: "districts",
//         localField: "hospital.districtId",
//         foreignField: "_id",
//         as: "district",
//       },
//     },
//     { $unwind: { path: "$district", preserveNullAndEmptyArrays: true } },
//     {
//       $project: {
//         hospital: "$hospital.name",
//         hospitalStatus: "$hospital.status",
//         district: "$district.name",
//         totalStock: 1,
//       },
//     },
//   ]);

//   return {
//     totalDistricts,
//     totalHospitals,
//     totalStock,
//     pendingApprovals,
//     nearExpiry,
//     chart,
//     hospitalChart,
//   };
// };


import Batch from "../models/Batch.js";
import District from "../models/District.js";
import Hospital from "../models/Hospital.js";
import TransferRequest from "../models/TransferRequest.js";

export const getDashboard = async (stateId) => {
  // ==============================
  // BASIC STATS
  // ==============================

  const totalDistricts = await District.countDocuments({ stateId });

  const totalHospitals = await Hospital.countDocuments({ stateId });

  const stockAgg = await Batch.aggregate([
    { $match: { stateId } },
    {
      $group: {
        _id: null,
        totalStock: { $sum: "$availableQty" },
      },
    },
  ]);

  const totalStock = stockAgg[0]?.totalStock || 0;

  const pendingApprovals = await TransferRequest.countDocuments({
    districtApproved: true,
    status: "PENDING",
  });

  // ==============================
  // DATE LOGIC
  // ==============================

  const today = new Date();
  const next30 = new Date();
  next30.setDate(today.getDate() + 30);

  // ==============================
  // NEAR EXPIRY COUNT (GLOBAL)
  // ==============================

  const nearExpiry = await Batch.countDocuments({
    stateId,
    expiryDate: { $lte: next30, $gte: today },
  });

  // ==============================
  // DISTRICT STOCK CHART
  // ==============================

  const chart = await Batch.aggregate([
    { $match: { stateId } },
    {
      $group: {
        _id: "$districtId",
        totalStock: { $sum: "$availableQty" },
      },
    },
    {
      $lookup: {
        from: "districts",
        localField: "_id",
        foreignField: "_id",
        as: "district",
      },
    },
    { $unwind: "$district" },
    {
      $project: {
        district: "$district.name",
        totalStock: 1,
      },
    },
  ]);

  // ==============================
  // HOSPITAL CHART
  // ==============================

  const hospitalChart = await Batch.aggregate([
    { $match: { stateId } },
    {
      $group: {
        _id: "$hospitalId",
        totalStock: { $sum: "$availableQty" },
      },
    },
    {
      $lookup: {
        from: "hospitals",
        localField: "_id",
        foreignField: "_id",
        as: "hospital",
      },
    },
    { $unwind: { path: "$hospital", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "districts",
        localField: "hospital.districtId",
        foreignField: "_id",
        as: "district",
      },
    },
    { $unwind: { path: "$district", preserveNullAndEmptyArrays: true } },
    {
      $project: {
        hospital: "$hospital.name",
        hospitalStatus: "$hospital.status",
        district: "$district.name",
        totalStock: 1,
      },
    },
  ]);

  // ==============================
  // DISTRICT-WISE SUMMARY (MAIN PART)
  // ==============================

  const districtSummaryRaw = await Batch.aggregate([
    { $match: { stateId } },

    {
      $group: {
        _id: "$districtId",

        totalStock: { $sum: "$availableQty" },

        // near expiry count
        nearExpiry: {
          $sum: {
            $cond: [
              {
                $and: [
                  { $lte: ["$expiryDate", next30] },
                  { $gte: ["$expiryDate", today] },
                ],
              },
              1,
              0,
            ],
          },
        },

        // shortage (basic logic)
        shortage: {
          $sum: {
            $cond: [{ $lte: ["$availableQty", 10] }, 1, 0],
          },
        },
      },
    },

    // join district
    {
      $lookup: {
        from: "districts",
        localField: "_id",
        foreignField: "_id",
        as: "district",
      },
    },
    { $unwind: "$district" },

    // hospitals count
    {
      $lookup: {
        from: "hospitals",
        localField: "_id",
        foreignField: "districtId",
        as: "hospitals",
      },
    },

    {
      $project: {
        districtId: "$_id",
        districtName: "$district.name",
        totalStock: 1,
        nearExpiry: 1,
        shortage: 1,
        hospitals: { $size: "$hospitals" },
      },
    },
  ]);

  // ==============================
  // STATUS LOGIC
  // ==============================

  const districtSummary = districtSummaryRaw.map((d) => {
    let status = "GOOD";

    if (d.shortage > 5 || d.nearExpiry > 10) {
      status = "CRITICAL";
    } else if (d.shortage > 0 || d.nearExpiry > 5) {
      status = "MODERATE";
    }

    return {
      ...d,
      status,
    };
  });

  // ==============================
  // FINAL RESPONSE
  // ==============================

  return {
    totalDistricts,
    totalHospitals,
    totalStock,
    pendingApprovals,
    nearExpiry,
    chart,
    hospitalChart,
    districtSummary, 
  };
};