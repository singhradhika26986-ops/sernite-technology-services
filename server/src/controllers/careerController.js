const Career = require("../models/Career");
const { sendSuccess, sendError } = require("../utils/apiResponse");

const getOpenCareers = async (_req, res, next) => {
  try {
    const jobs = await Career.find({ isOpen: true }).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Careers fetched", jobs);
  } catch (err) {
    next(err);
  }
};

const createCareer = async (req, res, next) => {
  try {
    const job = await Career.create(req.body);
    return sendSuccess(res, 201, "Job posting created", job);
  } catch (err) {
    next(err);
  }
};

const updateCareer = async (req, res, next) => {
  try {
    const job = await Career.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!job) return sendError(res, 404, "Career posting not found");
    return sendSuccess(res, 200, "Career updated", job);
  } catch (err) {
    next(err);
  }
};

const deleteCareer = async (req, res, next) => {
  try {
    const job = await Career.findByIdAndDelete(req.params.id);
    if (!job) return sendError(res, 404, "Career posting not found");
    return sendSuccess(res, 200, "Career deleted");
  } catch (err) {
    next(err);
  }
};

module.exports = { getOpenCareers, createCareer, updateCareer, deleteCareer };