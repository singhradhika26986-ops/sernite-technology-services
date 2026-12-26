const mongoose = require("mongoose");

const careerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    location: { type: String, default: "Remote" },
    employmentType: { type: String, default: "Full-time" },
    description: { type: String, required: true },
    requirements: [{ type: String, trim: true }],
    applyEmail: { type: String, default: "careers@sernite.local" },
    isOpen: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Career", careerSchema);
