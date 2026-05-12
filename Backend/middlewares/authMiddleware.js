import jwt from "jsonwebtoken";
import User from "../models/User.js";
import HospitalTeam from "../models/hospitalTeam.model.js";

// ✅ PROTECT MIDDLEWARE
export const protect = async (req, res, next) => {
  try {
    let token;

    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "No token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
const user =
  await User.findById(decoded.id) ||
  await HospitalTeam.findById(decoded.id);
req.user = user;   

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();

  } catch (error) {
    console.log("JWT ERROR:", error.message); // 🔥 MUST
    res.status(401).json({ message: error.message });
  }
};


// ✅ AUTHORIZE (RBAC)
export const authorize = (permissions = [], roles = []) => {
  return (req, res, next) => {

    const userPermissions = req.user.permissions || [];
    const userRole = req.user.role;

    // ensure array
    const permsArray = Array.isArray(permissions)
      ? permissions
      : [permissions];

    const rolesArray = Array.isArray(roles)
      ? roles
      : [roles];

    // ✅ check permissions
    const hasPermission = permsArray.length
      ? permsArray.some(p => userPermissions.includes(p))
      : false;

    // ✅ check roles
    const hasRole = rolesArray.length
      ? rolesArray.includes(userRole)
      : false;

    // ✅ FINAL CHECK (either works)
    if (!hasPermission && !hasRole) {
      return res.status(403).json({ message: "Access Denied" });
    }

    next();
  };
};