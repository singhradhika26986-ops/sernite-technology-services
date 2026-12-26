const express = require("express");
const { getApprovedTestimonials, createTestimonial, approveTestimonial } = require("../controllers/testimonialController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const router = express.Router();
router.get("/", getApprovedTestimonials);
router.post("/", createTestimonial);
router.patch("/:id/approve", protect, authorizeRoles("admin", "superadmin"), approveTestimonial);
module.exports = router;
