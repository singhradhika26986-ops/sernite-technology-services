// Admin-only content endpoints that the other routers do not provide.
const express = require("express");
const Testimonial = require("../models/Testimonial");
const Career = require("../models/Career");
const Application = require("../models/Application");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { sendSuccess, sendError } = require("../utils/apiResponse");

const router = express.Router();
router.use(protect, authorizeRoles("admin", "superadmin"));

const run = (handler) => async (req, res) => {
  try {
    const data = await handler(req);
    if (!data) return sendError(res, 404, "Record not found");
    return sendSuccess(res, 200, "OK", data);
  } catch (err) {
    if (err.name === "ValidationError" || err.name === "CastError") return sendError(res, 400, err.message);
    console.error(err);
    return sendError(res, 500, "Request failed");
  }
};
const pick = (body) =>
  Object.fromEntries(["authorName", "role", "company", "quote", "isApproved"].filter((k) => k in body).map((k) => [k, body[k]]));
const newest = (Model) => run(() => Model.find().sort({ createdAt: -1 }));

router.get("/testimonials", newest(Testimonial));
router.post("/testimonials", run((req) => Testimonial.create(pick(req.body))));
router.put("/testimonials/:id", run((req) => Testimonial.findByIdAndUpdate(req.params.id, pick(req.body), { new: true, runValidators: true })));
router.delete("/testimonials/:id", run((req) => Testimonial.findByIdAndDelete(req.params.id)));
router.get("/careers", newest(Career));
router.get("/applications", run(() => Application.find().populate("job", "title").sort({ createdAt: -1 })));
router.patch("/applications/:id", run((req) => Application.findByIdAndUpdate(req.params.id, { status: String(req.body.status) }, { new: true, runValidators: true })));

module.exports = router;
