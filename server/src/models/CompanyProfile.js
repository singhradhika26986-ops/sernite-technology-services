const mongoose = require("mongoose");

const companyProfileSchema = new mongoose.Schema({
  displayName: { type: String, default: "Sernite" },
  email: { type: String, default: "" },
  phone: { type: String, default: "" },
  address: { type: String, default: "" },
  overview: { type: String, default: "" },
  history: { type: String, default: "" },
  mission: { type: String, default: "" },
  vision: { type: String, default: "" },
  values: [{ type: String, trim: true }],
  socialLinks: [{
    _id: false,
    label: { type: String, required: true },
    url: { type: String, required: true }
  }],
  published: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("CompanyProfile", companyProfileSchema);
