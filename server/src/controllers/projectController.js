const Project = require("../models/Project");
const { sendSuccess, sendError } = require("../utils/apiResponse");

const getPublishedProjects = async (_req, res, next) => {
  try {
    const projects = await Project.find({ status: "published" }).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Projects fetched", projects);
  } catch (err) {
    next(err);
  }
};

const getAllProjectsAdmin = async (_req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    return sendSuccess(res, 200, "All projects fetched", projects);
  } catch (err) {
    next(err);
  }
};

const createProject = async (req, res, next) => {
  try {
    const coverImage = req.file ? `/uploads/${req.file.filename}` : req.body.coverImage || "";
    const project = await Project.create({ ...req.body, coverImage });
    return sendSuccess(res, 201, "Project created", project);
  } catch (err) {
    next(err);
  }
};

const updateProject = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (req.file) updates.coverImage = `/uploads/${req.file.filename}`;
    const project = await Project.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!project) return sendError(res, 404, "Project not found");
    return sendSuccess(res, 200, "Project updated", project);
  } catch (err) {
    next(err);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return sendError(res, 404, "Project not found");
    return sendSuccess(res, 200, "Project deleted");
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getPublishedProjects,
  getAllProjectsAdmin,
  createProject,
  updateProject,
  deleteProject,
};
