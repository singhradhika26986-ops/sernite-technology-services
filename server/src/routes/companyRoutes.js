const express = require("express");
const CompanyProfile = require("../models/CompanyProfile");
const { sendSuccess } = require("../utils/apiResponse");
const router = express.Router();

router.get("/", async (_req, res, next) => {
  try {
    const profile = await CompanyProfile.findOne({ published: true }).sort({ updatedAt: -1 });
    return sendSuccess(res, 200, "Company profile fetched", profile ? [profile] : []);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
