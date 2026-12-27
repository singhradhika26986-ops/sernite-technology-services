const express = require("express");
const TeamMember = require("../models/TeamMember");
const { sendSuccess } = require("../utils/apiResponse");
const router = express.Router();

router.get("/", async (_req, res, next) => {
  try {
    const members = await TeamMember.find({ published: true }).sort({ displayOrder: 1, name: 1 });
    return sendSuccess(res, 200, "Published team profiles fetched", members);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
