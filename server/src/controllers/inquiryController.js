const Inquiry = require("../models/Inquiry");
const { sendSuccess, sendError } = require("../utils/apiResponse");

const createInquiry = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (req.accountType === "user" && req.user?._id) {
      payload.user = req.user._id;
    }
    const inquiry = await Inquiry.create(payload);
    return sendSuccess(res, 201, "Inquiry submitted", inquiry);
  } catch (err) {
    next(err);
  }
};

const getInquiries = async (req, res, next) => {
  try {
    const filter = req.accountType === "admin" ? {} : { user: req.user._id };
    const inquiries = await Inquiry.find(filter).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Inquiries fetched", inquiries);
  } catch (err) {
    next(err);
  }
};

const updateInquiryStatus = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!inquiry) return sendError(res, 404, "Inquiry not found");
    return sendSuccess(res, 200, "Inquiry updated", inquiry);
  } catch (err) {
    next(err);
  }
};

module.exports = { createInquiry, getInquiries, updateInquiryStatus };