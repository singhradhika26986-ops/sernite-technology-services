const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    company: { type: String, default: "" },
    service: { type: String, required: true, trim: true },
    budget: { type: String, default: "" },
    timeline: { type: String, default: "" },
    details: { type: String, required: true, trim: true },
    status: { type: String, enum: ["pending", "contacted", "quoted", "closed"], default: "pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inquiry", inquirySchema);
