// import TransferRequest from "../models/TransferRequest.js";
// import Transaction from "../models/Transaction.js";
// import Inventory from "../models/Inventory.js"; // 🔥 ADD
// import { logAudit } from "../utils/auditLogger.js";
// import Hospital from "../models/Hospital.js";

// // 🔥 1. CREATE REQUEST
// export const createTransferRequest = async (req, res) => {
//   try {
//     const { medicine, quantity } = req.body;

//    // 🔥 Step 1: same district hospitals

// const currentHospital = await Hospital.findById(req.user?.hospitalId);

// if (!currentHospital) {
//   return res.status(400).json({
//     message: "User hospital not found. Please login with correct hospital user."
//   });
// }

// // Fetch  smae  District hospitals excluding current  hospital
// const hospitals = await Hospital.find({
//   districtId: currentHospital.districtId,
//   _id: { $ne: req.user.hospitalId }
// });

// const hospitalIds = hospitals.map(h => h._id);

// // 🔥 Step 2: inventory check
// const inventory = await Inventory.find({
//   hospitalId: { $in: hospitalIds },
//   medicineId: medicine,
//   quantity: { $gte: quantity }
// }).sort({ expiryDate: 1 });
// // 🔥 Step 3: select best hospital
// if (!inventory.length) {
//   return res.status(404).json({ message: "No stock available" });
// }

// const selectedHospital = inventory[0].hospitalId;

// // 🔥 Step 4: create request
// const request = await TransferRequest.create({
//   medicine,
//   quantity,
//   fromHospital: req.user.hospitalId,
//   toHospital: selectedHospital,   //
// requestedBy: req.user._id
// });

//     await logAudit(
//       "TRANSFER_REQUEST_CREATED",
//       req.user._id,
//       "Transfer request created",
//       "TransferRequest",
//       request._id
//     );

//     res.status(201).json({
//       message: "Transfer request created",
//       data: request
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 🔥 2. HOSPITAL APPROVE
// export const hospitalApprove = async (req, res) => {
//   try {
//     const request = await TransferRequest.findById(req.params.id);

//     if (!request) {
//       return res.status(404).json({ message: "Request not found" });
//     }

//     request.hospitalApproved = true;
//     request.approvedByHospital = req.user._id;

//     // 🔥 FIX
//     request.status = "APPROVED";

//     await request.save();

//     res.json({ message: "Approved by hospital" });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 🔥 3. DISTRICT APPROVE
// export const districtApprove = async (req, res) => {
//   try {
//     const request = await TransferRequest.findById(req.params.id);

//     if (!request) {
//       return res.status(404).json({ message: "Request not found" });
//     }

//     request.districtApproved = true;
//     request.approvedByDistrict = req.user._id;
//     request.status = "APPROVED";

//     await request.save();

//     res.json({ message: "Approved by district" });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 🔥 4. DISPATCH (🔥 INVENTORY + TRANSACTION)
// export const dispatchTransfer = async (req, res) => {
//   try {
//     const request = await TransferRequest.findById(req.params.id);

//     if (!request) {
//       return res.status(404).json({ message: "Request not found" });
//     }

//     if (request.status !== "APPROVED") {
//       return res.status(400).json({ message: "Not approved yet" });
//     }

//     // 🔥 Inventory check
//     const inventory = await Inventory.findOne({
//       hospitalId: request.toHospital,
//       medicineId: request.medicine
//     });

//     if (!inventory || inventory.quantity < request.quantity) {
//       return res.status(400).json({ message: "Not enough stock" });
//     }

//     // 🔥 Reduce stock
//     inventory.quantity -= request.quantity;
//     await inventory.save();

//     // 🔥 Transaction
//   await Transaction.create({
//   type: "TRANSFER_DISPATCH",
//   hospitalId: request.toHospital,        // supplier
//   medicineId: request.medicine,
//   quantity: request.quantity,
//   fromHospitalId: request.toHospital,    // supplier
//   toHospitalId: request.fromHospital,    // receiver
//   relatedRequestId: request._id
// });

//     request.status = "DISPATCHED";
//     request.dispatchDate = new Date();

//     await request.save();

//     await logAudit(
//       "TRANSFER_DISPATCHED",
//       req.user._id,
//       "Stock dispatched",
//       "TransferRequest",
//       request._id
//     );

//     res.json({
//       message: "Stock dispatched",
//       data: request
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 🔥 5. RECEIVE (🔥 INVENTORY + TRANSACTION)
// export const receiveTransfer = async (req, res) => {
//   try {
//     const request = await TransferRequest.findById(req.params.id);

//     if (!request) {
//       return res.status(404).json({ message: "Request not found" });
//     }

//     if (request.status !== "DISPATCHED") {
//       return res.status(400).json({ message: "Not dispatched yet" });
//     }

//        const supplierStock = await Inventory.findOne({
//   hospitalId: request.toHospital,
//   medicineId: request.medicine
// });

//     // 🔥 Add stock
//     let inventory = await Inventory.findOne({
//       hospitalId: request.fromHospital,
//       medicineId: request.medicine
//     });

//     if (inventory) {
//       inventory.quantity += request.quantity;
//     } else {
//       inventory = new Inventory({
//         hospitalId: request.fromHospital,
//         medicineId: request.medicine,
//          batchNumber: supplierStock.batchNumber,
//     expiryDate: supplierStock.expiryDate,
//         quantity: request.quantity
//       });
//     }

//     await inventory.save();

//     // 🔥 Transaction
//     await Transaction.create({
//       type: "TRANSFER_RECEIPT",
//       hospitalId: request.fromHospital,
//       medicineId: request.medicine,
//       quantity: request.quantity,
//       fromHospitalId: request.toHospital,
//       toHospitalId: request.fromHospital,
//       relatedRequestId: request._id
//     });

//     request.status = "COMPLETED";
//     request.receivedDate = new Date();

//     await request.save();

//     await logAudit(
//       "TRANSFER_RECEIVED",
//       req.user._id,
//       "Stock received",
//       "TransferRequest",
//       request._id
//     );

//     res.json({
//       message: "Stock received",
//       data: request
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 🔥 6. GET ALL REQUESTS
// export const getTransferRequests = async (req, res) => {
//   try {
// const requests = await TransferRequest.find({
//   $or: [
//     { fromHospital: req.user.hospitalId }, // जिसने request की
//     { toHospital: req.user.hospitalId }    // जो supply करेगा
//   ]
// })
//   .populate("medicine", "name medicineName")
//   .populate("fromHospital")
//   .populate("toHospital")
//   .populate("requestedBy")
//   .populate("approvedByHospital")
//   .populate("approvedByDistrict");

// res.json(requests);

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// export const getDistrictTransfers = async (req, res) => {
//   try {

//     // 1. district admin ka districtId
//     const districtId = req.user.districtId;

//     // 2. us district ke hospitals nikaalo
//     const hospitals = await Hospital.find({ districtId });
//     const hospitalIds = hospitals.map(h => h._id);

//     // 3. unhi hospitals ki requests lao
//  const requests = await TransferRequest.find({
//   districtApproved: false,          // 🔥 pending only
//   hospitalApproved: true,           // 🔥 hospital ne approve kiya ho
//   $or: [
//     { fromHospital: { $in: hospitalIds } },
//     { toHospital: { $in: hospitalIds } }
//   ]
// })
//      .populate("medicine", "name medicineName")
//       .populate("fromHospital")
//       .populate("toHospital")
//       .populate("requestedBy");

//     res.json(requests);

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// //  STATE APPROVE
// export const approveTransfer = async (req, res) => {
//   try {
//     const request = await TransferRequest.findById(req.params.id);

//     if (!request) {
//       return res.status(404).json({ message: "Request not found" });
//     }

//     request.status = "APPROVED";
//     request.stateApproved = true;
//     request.approvedByState = req.user._id;

//     await request.save();

//     res.json({ message: "Approved by state" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // 6. STATE REJECT
// export const rejectTransfer = async (req, res) => {
//   try {
//     const request = await TransferRequest.findById(req.params.id);

//     if (!request) {
//       return res.status(404).json({ message: "Request not found" });
//     }

//     request.status = "REJECTED";
//     request.rejectionReason = req.body?.reason;
//     request.rejectedByState = req.user._id;

//     await request.save();

//     res.json({ message: "Rejected by state" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

import TransferRequest from "../models/TransferRequest.js";
import Transaction from "../models/Transaction.js";
import Inventory from "../models/Inventory.js";
import { logAudit } from "../utils/auditLogger.js";
import Hospital from "../models/Hospital.js";

// ================= CREATE REQUEST =================
export const createTransferRequest = async (req, res) => {
  try {
    const { medicine, quantity } = req.body;

    const currentHospital = await Hospital.findById(req.user?.hospitalId);

    if (!currentHospital) {
      return res.status(400).json({
        message: "User hospital not found",
      });
    }

    // same district hospitals
    const hospitals = await Hospital.find({
      districtId: currentHospital.districtId,
      _id: { $ne: req.user.hospitalId },
    });

    const hospitalIds = hospitals.map((h) => h._id);

    // inventory check (FEFO)
    const inventory = await Inventory.find({
      hospitalId: { $in: hospitalIds },
      medicineId: medicine,
      quantity: { $gte: quantity },
    }).sort({ expiryDate: 1 });

    if (!inventory.length) {
      return res.status(404).json({ message: "No stock available" });
    }

    const selectedHospital = inventory[0].hospitalId;

    const request = await TransferRequest.create({
      medicine,
      quantity,
      fromHospital: req.user.hospitalId,
      toHospital: selectedHospital,
      requestedBy: req.user._id,
      status: "PENDING",
    });

    await logAudit(
      "TRANSFER_REQUEST_CREATED",
      req.user._id,
      "Transfer request created",
      "TransferRequest",
      request._id,
    );

    res.status(201).json({
      message: "Transfer request created",
      data: request,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= HOSPITAL APPROVE =================
export const hospitalApprove = async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id);

    if (!request) return res.status(404).json({ message: "Request not found" });

    if (request.hospitalApproved) {
      return res.status(400).json({ message: "Already approved by hospital" });
    }

    if (request.status !== "PENDING") {
      return res.status(400).json({ message: "Invalid stage" });
    }

    request.hospitalApproved = true;
    request.approvedByHospital = req.user._id;

    await request.save();

    res.json({ message: "Approved by hospital" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= DISTRICT APPROVE =================
export const districtApprove = async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id);

    if (!request) return res.status(404).json({ message: "Request not found" });

    if (!request.hospitalApproved) {
      return res.status(400).json({ message: "Hospital approval required" });
    }

    if (request.districtApproved) {
      return res.status(400).json({ message: "Already approved by district" });
    }

    request.districtApproved = true;
    request.approvedByDistrict = req.user._id;

    await request.save();

    res.json({ message: "Approved by district" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= STATE APPROVE (FINAL) =================
export const approveTransfer = async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id);

    if (!request) return res.status(404).json({ message: "Request not found" });

    if (!request.districtApproved) {
      return res.status(400).json({ message: "District approval required" });
    }

    if (request.stateApproved) {
      return res.status(400).json({ message: "Already approved by state" });
    }

    request.stateApproved = true;
    request.approvedByState = req.user._id;

    // 🔥 ONLY HERE FINAL APPROVAL
    request.status = "APPROVED";

    await request.save();

    res.json({ message: "Approved by state" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= REJECT =================
export const rejectTransfer = async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id);

    if (!request) return res.status(404).json({ message: "Request not found" });

    if (request.status === "DISPATCHED" || request.status === "COMPLETED") {
      return res.status(400).json({ message: "Cannot reject now" });
    }

    request.status = "REJECTED";
    request.rejectionReason = req.body?.reason;
    request.rejectedByState = req.user._id;

    await request.save();

    res.json({ message: "Rejected by state" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= DISPATCH =================
export const dispatchTransfer = async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id);

    if (!request) return res.status(404).json({ message: "Request not found" });

    if (!request.stateApproved || request.status !== "APPROVED") {
      return res.status(400).json({ message: "State approval required" });
    }

    const inventory = await Inventory.findOne({
      hospitalId: request.toHospital,
      medicineId: request.medicine,
    });

    if (!inventory || inventory.quantity < request.quantity) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    inventory.quantity -= request.quantity;
    await inventory.save();

    await Transaction.create({
      type: "TRANSFER_DISPATCH",
      hospitalId: request.toHospital,
      medicineId: request.medicine,
      quantity: request.quantity,
      fromHospitalId: request.toHospital,
      toHospitalId: request.fromHospital,
      relatedRequestId: request._id,
    });

    request.status = "DISPATCHED";
    request.dispatchDate = new Date();

    await request.save();

    await logAudit(
      "TRANSFER_DISPATCHED",
      req.user._id,
      "Stock dispatched",
      "TransferRequest",
      request._id,
    );

    res.json({ message: "Stock dispatched", data: request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= RECEIVE =================
export const receiveTransfer = async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id);

    if (!request) return res.status(404).json({ message: "Request not found" });

    if (request.status !== "DISPATCHED") {
      return res.status(400).json({ message: "Not dispatched yet" });
    }

    const supplierStock = await Inventory.findOne({
      hospitalId: request.toHospital,
      medicineId: request.medicine,
    });

    let inventory = await Inventory.findOne({
      hospitalId: request.fromHospital,
      medicineId: request.medicine,
    });

    if (inventory) {
      inventory.quantity += request.quantity;
    } else {
      inventory = new Inventory({
        hospitalId: request.fromHospital,
        medicineId: request.medicine,
        batchNumber: supplierStock.batchNumber,
        expiryDate: supplierStock.expiryDate,
        quantity: request.quantity,
      });
    }

    await inventory.save();

    await Transaction.create({
      type: "TRANSFER_RECEIPT",
      hospitalId: request.fromHospital,
      medicineId: request.medicine,
      quantity: request.quantity,
      fromHospitalId: request.toHospital,
      toHospitalId: request.fromHospital,
      relatedRequestId: request._id,
    });

    request.status = "COMPLETED";
    request.receivedDate = new Date();

    await request.save();

    await logAudit(
      "TRANSFER_RECEIVED",
      req.user._id,
      "Stock received",
      "TransferRequest",
      request._id,
    );

    res.json({ message: "Stock received", data: request });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= GET USER REQUESTS =================
export const getTransferRequests = async (req, res) => {
  try {
    const requests = await TransferRequest.find({
      $or: [
        { fromHospital: req.user.hospitalId },
        { toHospital: req.user.hospitalId },
      ],
    })
      .populate("medicine", "medicineName")
      .populate("fromHospital")
      .populate("toHospital")
      .populate("requestedBy")
      .populate("approvedByHospital")
      .populate("approvedByDistrict")
      .populate("approvedByState");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= DISTRICT REQUESTS =================
export const getDistrictTransfers = async (req, res) => {
  try {
    const districtId = req.user.districtId;

    const hospitals = await Hospital.find({ districtId });
    const hospitalIds = hospitals.map((hospital) => hospital._id);

    const requests = await TransferRequest.find({
      districtApproved: false,
      hospitalApproved: true,
      $or: [
        { fromHospital: { $in: hospitalIds } },
        { toHospital: { $in: hospitalIds } },
      ],
    })
      .populate("medicine", "medicineName")
      .populate("fromHospital")
      .populate("toHospital")
      .populate("requestedBy");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStateTransfers = async (req, res) => {
  try {
    const stateId = req.user.stateId;

    const hospitals = await Hospital.find({ stateId });
    const hospitalIds = hospitals.map((h) => h._id);

    const requests = await TransferRequest.find({
      districtApproved: true,
      stateApproved: false,
      $or: [
        { fromHospital: { $in: hospitalIds } },
        { toHospital: { $in: hospitalIds } },
      ],
    })
      .populate("medicine", "medicineName")
      .populate("fromHospital")
      .populate("toHospital")
      .populate("requestedBy");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ================= ALL STATE TRANSFERS (HISTORY) =================
export const getAllStateTransfers = async (req, res) => {
  try {
    const stateId = req.user.stateId;

    const hospitals = await Hospital.find({ stateId });
    const hospitalIds = hospitals.map((h) => h._id);

    const requests = await TransferRequest.find({
      $or: [
        { fromHospital: { $in: hospitalIds } },
        { toHospital: { $in: hospitalIds } },
      ],
    })
      .populate("medicine", "medicineName")
      .populate("fromHospital")
      .populate("toHospital")
      .populate("requestedBy")
      .populate("approvedByHospital")
      .populate("approvedByDistrict")
      .populate("approvedByState");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
