const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  introduction: { type: String, required: true },
  expertise: [{ type: String, trim: true }],
  photograph: { type: String, default: "" },
  displayOrder: { type: Number, default: 0 },
  published: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("TeamMember", teamMemberSchema);
