import User from "../models/User.js";
import "../models/State.js";
import "../models/District.js";
import "../models/Hospital.js";
import bcrypt from "bcryptjs";

export const createUser = async (req, res) => {
  try {
    const { password } = req.body;
    const existingUser = await User.findOne({
      email: req.body.email,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    // password hash
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      ...req.body,
      password: hashedPassword,
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUsers = async (req, res) => {
  try {
    const filter = {};

    if (req.query.role) {
      filter.role = req.query.role;
    }

    const users = await User.find(filter)
      .populate("stateId")
      .populate("districtId")
      .populate("hospitalId");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
