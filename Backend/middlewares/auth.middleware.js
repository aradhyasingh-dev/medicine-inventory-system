import jwt from "jsonwebtoken";
import User from "../models/User.js"; // 👈 IMPORTANT
import HospitalTeam from "../models/hospitalTeam.model.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token ❌" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 🔥 DB se user fetch karo
const user =
  await User.findById(decoded.id) ||
  await HospitalTeam.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found ❌" });
    }

    req.user = user;

    // console.log("USER ROLE:", req.user.role);

    next();

  } catch (err) {
    //  console.log("AUTH ERROR:", err.message);  
    return res.status(401).json({ message: "Invalid token ❌" });
  }
};