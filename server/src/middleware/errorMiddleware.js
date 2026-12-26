const { sendError } = require("../utils/apiResponse");

const notFound = (req, res) => {
  return sendError(res, 404, `Route not found: ${req.originalUrl}`);
};

const errorHandler = (err, req, res, next) => {
  console.error(err);
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";
  return sendError(res, statusCode, message);
};

module.exports = { notFound, errorHandler };