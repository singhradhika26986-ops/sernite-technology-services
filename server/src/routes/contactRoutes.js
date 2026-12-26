const express = require("express");
const { createContact, getContacts, updateContactStatus } = require("../controllers/contactController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const router = express.Router();
router.post("/", createContact);
router.get("/", protect, authorizeRoles("admin", "superadmin"), getContacts);
router.patch("/:id/status", protect, authorizeRoles("admin", "superadmin"), updateContactStatus);
module.exports = router;
