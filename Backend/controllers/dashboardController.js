import Medicine from "../models/Medicine.js";
import Batch from "../models/Batch.js";
import TransferRequest from "../models/TransferRequest.js";
import District from "../models/District.js";
import Hospital from "../models/Hospital.js";

export const getHospitalDashboard = async (req, res) => {
  try {

    const hospitalId = req.user?.hospitalId;

    if (!hospitalId) {
      return res.status(400).json({ message: "Hospital ID missing" });
    }

    const today = new Date();
    const next30 = new Date();
    next30.setDate(today.getDate() + 30);

    // ✅ FILTERED DATA (IMPORTANT 🔥)

    const totalMedicines = await Medicine.countDocuments({
      hospitalId
    });

    const totalBatches = await Batch.countDocuments({
      hospitalId
    });

    const nearExpiry = await Batch.countDocuments({
      hospitalId,
      expiryDate: { $lte: next30, $gte: today }
    });

    const expired = await Batch.countDocuments({
      hospitalId,
      expiryDate: { $lt: today }
    });

    const outOfStockMedicines = await Batch.countDocuments({
      hospitalId,
      availableQty: 0
    });

    // ⚠️ low stock (better logic)
    const lowStockMedicines = await Batch.countDocuments({
      hospitalId,
      availableQty: { $lte: 10 } // change as per logic
    });

    // ✅ TRANSFERS
    const pendingIncomingTransfers = await TransferRequest.countDocuments({
      toHospital: hospitalId,
      status: { $in: ["PENDING", "APPROVED", "DISPATCHED"] }
    });

    const pendingOutgoingTransfers = await TransferRequest.countDocuments({
      fromHospital: hospitalId,
      status: { $in: ["PENDING", "APPROVED"] }
    });

    // ✅ TOTAL STOCK (FILTERED)
    const totalStock = await Batch.aggregate([
      {
        $match: { hospitalId }
      },
      {
        $group: {
          _id: null,
          totalQty: { $sum: "$availableQty" }
        }
      }
    ]);

    res.json({
      totalMedicines,
      totalBatches,
      totalStockQuantity: totalStock[0]?.totalQty || 0,
      nearExpiry,
      expired,
      lowStockMedicines,
      outOfStockMedicines,
      pendingIncomingTransfers,
      pendingOutgoingTransfers
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStateDashboard = async (req, res) => {
  try {

    const stateId = req.user?.stateId;

    if (!stateId) {
      return res.status(400).json({ message: "State ID missing" });
    }

    const today = new Date();
    const next30 = new Date();
    next30.setDate(today.getDate() + 30);

    // ✅ BASIC COUNTS
    const totalDistricts = await District.countDocuments({ state: stateId });

    const totalHospitals = await Hospital.countDocuments({ state: stateId });

    // ✅ STOCK DATA
    const totalBatches = await Batch.countDocuments({ stateId });

    const nearExpiry = await Batch.countDocuments({
      stateId,
      expiryDate: { $lte: next30, $gte: today }
    });

    const expired = await Batch.countDocuments({
      stateId,
      expiryDate: { $lt: today }
    });

    const lowStock = await Batch.countDocuments({
      stateId,
      availableQty: { $lte: 10 }
    });

    // ✅ TOTAL STOCK
    const totalStock = await Batch.aggregate([
      { $match: { stateId } },
      {
        $group: {
          _id: null,
          totalQty: { $sum: "$availableQty" }
        }
      }
    ]);

    // ✅ TRANSFERS
    const pendingTransfers = await TransferRequest.countDocuments({
      status: { $in: ["PENDING", "APPROVED"] }
    });

    res.json({
      totalDistricts,
      totalHospitals,
      totalBatches,
      totalStockQuantity: totalStock[0]?.totalQty || 0,
      nearExpiry,
      expired,
      lowStock,
      pendingTransfers
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};