import Hospital from "../models/Hospital.js";

export const createHospital = async (req, res) => {
  try {

    const hospital = await Hospital.create(req.body);

    res.status(201).json(hospital);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getHospitals = async (req, res) => {
  try {

    const hospitals = await Hospital.find()
      .populate("stateId")
      .populate("districtId");

    res.json(hospitals);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};