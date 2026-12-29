const express = require("express");
const { createInquiry, getInquiries, updateInquiryStatus } = require("../controllers/inquiryController");
const { protect, optionalAuth } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const router = express.Router();
router.post("/", optionalAuth, createInquiry);
router.get("/", protect, getInquiries);
router.patch("/:id/status", protect, authorizeRoles("admin", "superadmin"), updateInquiryStatus);
module.exports = router;
