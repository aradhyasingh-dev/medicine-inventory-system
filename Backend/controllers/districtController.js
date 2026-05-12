import District from "../models/District.js";


// ================= CREATE DISTRICT =================
export const createDistrict = async (req, res) => {
  try {
    const { name, stateId } = req.body;

    // 🔥 role check (extra safety)
    if (!["central_admin", "state_admin"].includes(req.user.role)) {
      return res.status(403).json({ message: "Access Denied" });
    }

    // 🔥 state_admin sirf apne state me create kare
    let finalStateId = stateId;

    if (req.user.role === "state_admin") {
      finalStateId = req.user.stateId;
    }

    if (!finalStateId) {
      return res.status(400).json({ message: "State ID required" });
    }

    const district = await District.create({
      name,
      stateId: finalStateId
    });

    res.status(201).json({
      success: true,
      data: district
    });

  } catch (error) {

    if (error.code === 11000) {
      return res.status(400).json({
        message: "District already exists"
      });
    }

    res.status(500).json({
      message: error.message
    });
  }
};



// ================= GET DISTRICTS =================
export const getDistricts = async (req, res) => {
  try {

    let filter = {};

    // 🔥 RBAC FILTERING
    if (req.user.role === "state_admin") {
      filter.stateId = req.user.stateId;
    }

    if (req.user.role === "district_admin") {
      filter._id = req.user.districtId;
    }

    // central_admin → no filter (sab dekhega)

    const districts = await District
      .find(filter)
      .populate("stateId", "name");

    res.status(200).json({
      success: true,
      count: districts.length,
      data: districts
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};