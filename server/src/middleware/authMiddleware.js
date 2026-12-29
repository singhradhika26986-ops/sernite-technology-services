const User = require("../models/User");
const Admin = require("../models/Admin");
const { verifyToken } = require("../utils/jwt");
const { sendError } = require("../utils/apiResponse");

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return sendError(res, 401, "Unauthorized: token missing");
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyToken(token);

    if (decoded.accountType === "admin") {
      const admin = await Admin.findById(decoded.id).select("-password");
      if (!admin) return sendError(res, 401, "Unauthorized: admin not found");
      req.user = admin;
      req.accountType = "admin";
    } else {
      const user = await User.findById(decoded.id).select("-password");
      if (!user || !user.isActive) {
        return sendError(res, 401, "Unauthorized: user inactive or not found");
      }
      req.user = user;
      req.accountType = "user";
    }

    return next();
  } catch (error) {
    return sendError(res, 401, "Unauthorized: invalid or expired token");
  }
};

// Guests pass through; a supplied token must be valid.
const optionalAuth = (req, res, next) => (req.headers.authorization ? protect(req, res, next) : next());

module.exports = { protect, optionalAuth };