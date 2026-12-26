const { sendError } = require("../utils/apiResponse");

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const role = req.user?.role;
    if (!role || !allowedRoles.includes(role)) {
      return sendError(res, 403, "Forbidden: insufficient permissions");
    }
    return next();
  };
};

module.exports = { authorizeRoles };