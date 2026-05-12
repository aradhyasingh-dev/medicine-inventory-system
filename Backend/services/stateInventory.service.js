import Batch from "../models/Batch.js";

export const getInventory = async (stateId) => {
  const today = new Date();
  const next30 = new Date();
  next30.setDate(today.getDate() + 30);

  const batches = await Batch.find({
    stateId,
  })
    .populate("medicine")
    .populate("districtId")
    .populate("hospitalId");

  const inventory = batches.map((batch) => ({
    district: batch.districtId?.name || "-",
    hospital: batch.hospitalId?.name || "-",
    medicine: batch.medicine?.medicineName || batch.medicine?.name || "-",
    batchNo: batch.batchNumber,
    expiryDate: batch.expiryDate,
    quantity: batch.availableQty,
    location: batch.storageLocation || "-",
    nearExpiry: batch.expiryDate >= today && batch.expiryDate <= next30,
    lowStock: batch.availableQty < 20,
  }));

  return {
    inventory,
    nearExpiry: inventory.filter((item) => item.nearExpiry),
    lowStock: inventory.filter((item) => item.lowStock),
  };
};
