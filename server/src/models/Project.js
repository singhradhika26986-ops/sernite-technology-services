const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    client: { type: String, default: "" },
    category: { type: String, default: "General" },
    summary: { type: String, default: "" },
    description: { type: String, required: true },
    techStack: [{ type: String, trim: true }],
    challenge: { type: String, default: "" },
    approach: { type: String, default: "" },
    deliverables: [{ type: String, trim: true }],
    outcomes: { type: String, default: "" },
    service: { type: String, default: "" },
    coverImage: { type: String, default: "" },
    liveUrl: { type: String, default: "" },
    repoUrl: { type: String, default: "" },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
