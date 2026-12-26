const Testimonial = require("../models/Testimonial");
const { sendSuccess, sendError } = require("../utils/apiResponse");

const getApprovedTestimonials = async (_req, res, next) => {
  try {
    const items = await Testimonial.find({ isApproved: true }).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Testimonials fetched", items);
  } catch (err) {
    next(err);
  }
};

const createTestimonial = async (req, res, next) => {
  try {
    const item = await Testimonial.create({ ...req.body, isApproved: false });
    return sendSuccess(res, 201, "Testimonial submitted for review", item);
  } catch (err) {
    next(err);
  }
};

const approveTestimonial = async (req, res, next) => {
  try {
    const item = await Testimonial.findByIdAndUpdate(
      req.params.id,
      { isApproved: req.body.isApproved ?? true },
      { new: true }
    );
    if (!item) return sendError(res, 404, "Testimonial not found");
    return sendSuccess(res, 200, "Testimonial updated", item);
  } catch (err) {
    next(err);
  }
};

module.exports = { getApprovedTestimonials, createTestimonial, approveTestimonial };