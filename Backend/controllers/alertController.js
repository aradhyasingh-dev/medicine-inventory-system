import Batch from "../models/Batch.js";
import TransferRequest from "../models/TransferRequest.js";

// Near Expiry Alerts
export const getNearExpiryAlerts = async (req, res) => {
  try {

    const today = new Date();
    const next30 = new Date();
    next30.setDate(today.getDate() + 30);

  const batches = await Batch.find({
  expiryDate: { $lte: next30, $gte: today },
  medicine: { $ne: null }   // 🔥 ADD THIS LINE
}).populate("medicine");

    res.json({
      alertType: "NEAR_EXPIRY",
      count: batches.length,
      data: batches
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Expired Stock Alerts
export const getExpiredAlerts = async (req, res) => {
  try {

    const today = new Date();

const batches = await Batch.find({
  expiryDate: { $lt: today },
  medicine: { $ne: null }   // 🔥 ADD THIS
}).populate("medicine");
    res.json({
      alertType: "EXPIRED_STOCK",
      count: batches.length,
      data: batches
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// Pending Transfer Alerts
export const getPendingTransferAlerts = async (req, res) => {
  try {

    const transfers = await TransferRequest.find({
      status: "PENDING"
    });

    res.json({
      alertType: "PENDING_TRANSFER",
      count: transfers.length,
      data: transfers
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};