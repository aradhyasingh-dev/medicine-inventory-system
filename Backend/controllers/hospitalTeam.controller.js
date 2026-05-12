import HospitalTeam from "../models/hospitalTeam.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/sendMail.js";
import crypto from "crypto";
import { ROLE_PERMISSIONS } from "../constants/rolePermissions.js";

// 🔑 LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await HospitalTeam.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // 🔥 Generate token with permissions from role
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        hospitalId: user.hospitalId,
        permissions: ROLE_PERMISSIONS[user.role] || [],
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    // Send user data without password
    const userData = {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      hospitalId: user.hospitalId,
    };

    res.json({ token, user: userData });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ CREATE USER

export const createHospitalTeam = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    console.log("USER:", req.user);
    console.log("BODY:", req.body);
    const { firstName, lastName, email, phoneNumber, password, role } =
      req.body;

    // Validate required fields
    if (
      !firstName ||
      !lastName ||
      !email ||
      !phoneNumber ||
      !password ||
      !role
    ) {
      return res.status(400).json({ message: "All fields required" });
    }

    // Allowed roles to create
    const allowedRolesToCreate = [
      "MEDICAL_SUPERINTENDENT",
      "STORE_MANAGER",
      "PHARMACIST",
      "AUDITOR",
    ];

    const normalizedRole = role.toUpperCase();

    if (!allowedRolesToCreate.includes(normalizedRole)) {
      return res
        .status(400)
        .json({ message: "Not allowed to create this role" });
    }

    // Check for duplicate user
    const existingUser = await HospitalTeam.findOne({
      email: email.toLowerCase(),
      hospitalId: req.user?.hospitalId,
    });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Get permissions for the role
    const permissions = ROLE_PERMISSIONS[normalizedRole] || [];

    if (!permissions.length) {
      return res.status(400).json({ message: "Invalid role" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await HospitalTeam.create({
      firstName,
      lastName,
      email: email.toLowerCase(),
      phoneNumber,
      password: hashedPassword,
      role: normalizedRole,
      permissions,
      hospitalId: req.user.hospitalId,
    });

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      message: "User created successfully",
      user: userResponse,
    });

    // 🔥 UNCOMMENT for reset token + email functionality
    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetToken = resetToken;
    user.resetTokenExpiry = Date.now() + 15 * 60 * 1000;
    await user.save();
    const resetLink = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
    await sendEmail(
      user.email,
      "Set Your Password",
      `
        <h3>Welcome to Hospital System</h3>
        <p>Click below to set your password:</p>
        <a href="${resetLink}">Reset Password</a>
        <p>This link expires in 15 minutes</p>
      `,
    );
  } catch (err) {
    console.error("CREATE ERROR:", err);

    // Handle duplicate key error
    if (err.code === 11000) {
      return res
        .status(400)
        .json({ message: "User with this email already exists" });
    }

    res.status(500).json({ message: err.message });
  }
};

// ✅ GET ALL USERS
export const getHospitalTeam = async (req, res) => {
  try {
    const { role } = req.query;

    const filter = { hospitalId: req.user.hospitalId };

    if (role) filter.role = role;

    const users = await HospitalTeam.find(filter)
      .select("-password")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: users.length,
      users,
    });
  } catch (err) {
    console.error("Get users error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ GET USER BY ID
export const getHospitalTeamById = async (req, res) => {
  try {
    const user = await HospitalTeam.findOne({
      _id: req.params.id,
      hospitalId: req.user.hospitalId,
    }).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    console.error("Get user by ID error:", err);

    if (err.kind === "ObjectId") {
      return res.status(400).json({ message: "Invalid user ID format" });
    }

    res.status(500).json({ message: err.message });
  }
};

// 🔐 RESET PASSWORD
export const resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    if (!token || !password) {
      return res.status(400).json({ message: "Token and password required" });
    }

    // Password validation
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    const user = await HospitalTeam.findOne({
      resetToken: token,
      resetTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.resetToken = null;
    user.resetTokenExpiry = null;

    await user.save();

    res.json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (err) {
    console.error("Reset password error:", err);
    res.status(500).json({ message: err.message });
  }
};

// 🔐 CHANGE PASSWORD (for authenticated users)
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res
        .status(400)
        .json({ message: "Current password and new password required" });
    }

    if (newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: "New password must be at least 6 characters" });
    }

    const user = await HospitalTeam.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (err) {
    console.error("Change password error:", err);
    res.status(500).json({ message: err.message });
  }
};

// 🗑 DELETE USER
export const deleteHospitalTeam = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await HospitalTeam.findOne({
      _id: userId,
      hospitalId: req.user.hospitalId,
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ❌ Cannot delete self
    if (user._id.toString() === req.user.id.toString()) {
      return res.status(400).json({
        message: "You cannot delete yourself",
      });
    }

    // Optional: Prevent deleting last admin
    const adminCount = await HospitalTeam.countDocuments({
      hospitalId: req.user.hospitalId,
      role: "MEDICAL_SUPERINTENDENT",
    });

    if (user.role === "medical_superintendent" && adminCount <= 1) {
      return res.status(400).json({
        message: "Cannot delete the last medical superintendent",
      });
    }

    await user.deleteOne();

    res.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err) {
    console.error("DELETE ERROR:", err);

    if (err.kind === "ObjectId") {
      return res.status(400).json({ message: "Invalid user ID format" });
    }

    res.status(500).json({ message: err.message });
  }
};

// 📊 GET CURRENT USER PROFILE
export const getCurrentUser = async (req, res) => {
  try {
    const user = await HospitalTeam.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      success: true,
      user,
    });
  } catch (err) {
    console.error("Get current user error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✏️ UPDATE USER
export const updateHospitalTeam = async (req, res) => {
  try {
    const { firstName, lastName, phoneNumber, role, isActive } = req.body;
    const userId = req.params.id;

    const user = await HospitalTeam.findOne({
      _id: userId,
      hospitalId: req.user.hospitalId,
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Cannot change own role
    if (req.user.id === userId && role && role !== user.role) {
      return res
        .status(400)
        .json({ message: "You cannot change your own role" });
    }

    // Update fields
    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (phoneNumber) user.phoneNumber = phoneNumber;

    if (role) {
      const allowedRoles = [
        "medical_superintendent",
        "store_manager",
        "pharmacist",
        "auditor",
      ];
      const normalizedRole = role.toLowerCase();

      if (!allowedRoles.includes(normalizedRole)) {
        return res.status(400).json({ message: "Invalid role" });
      }

      user.role = normalizedRole;
      user.permissions = ROLE_PERMISSIONS[normalizedRole];
    }

    if (typeof isActive === "boolean") user.isActive = isActive;

    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;

    res.json({
      success: true,
      message: "User updated successfully",
      user: userResponse,
    });
  } catch (err) {
    console.error("Update user error:", err);
    res.status(500).json({ message: err.message });
  }
};
