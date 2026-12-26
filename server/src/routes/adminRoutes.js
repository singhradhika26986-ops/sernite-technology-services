const express = require("express");
const { getDashboardStats, getUsers } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const router = express.Router();
router.use(protect, authorizeRoles("admin", "superadmin"));
router.get("/stats", getDashboardStats);
router.get("/users", getUsers);
module.exports = router;
