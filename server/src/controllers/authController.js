const User = require("../models/User");
const Admin = require("../models/Admin");
const { signToken } = require("../utils/jwt");
const { sendSuccess, sendError } = require("../utils/apiResponse");

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (![name, email, password].every((v) => typeof v === "string" && v.trim())) {
      return sendError(res, 400, "Name, email, and password are required");
    }
    if (name.length > 100 || email.length > 250 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return sendError(res, 400, "Enter a valid name and email address");
    }
    if (password.length < 8 || password.length > 72 || !/[a-z]/i.test(password) || !/\d/.test(password)) {
      return sendError(res, 400, "Password needs 8 to 72 characters with a letter and a number");
    }

    const exists = await User.findOne({ email: email.trim().toLowerCase() });
    if (exists) return sendError(res, 409, "Email already registered");

    const user = await User.create({ name, email, password });
    const token = signToken({ id: user._id, accountType: "user", role: user.role });

    return sendSuccess(res, 201, "Registered successfully", {
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || "").trim().toLowerCase() }).select("+password");
    if (!user || !(await user.matchPassword(String(password || "")))) {
      return sendError(res, 401, "Invalid credentials");
    }
    if (!user.isActive) return sendError(res, 403, "Account is inactive");

    const token = signToken({ id: user._id, accountType: "user", role: user.role });
    return sendSuccess(res, 200, "Login successful", {
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email: String(email || "").trim().toLowerCase() }).select("+password");
    if (!admin || !(await admin.matchPassword(String(password || "")))) {
      return sendError(res, 401, "Invalid admin credentials");
    }

    admin.lastLogin = new Date();
    await admin.save();

    const token = signToken({ id: admin._id, accountType: "admin", role: admin.role });
    return sendSuccess(res, 200, "Admin login successful", {
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res) => {
  return sendSuccess(res, 200, "Profile fetched", {
    accountType: req.accountType,
    profile: req.user,
  });
};

module.exports = { registerUser, loginUser, loginAdmin, getMe };