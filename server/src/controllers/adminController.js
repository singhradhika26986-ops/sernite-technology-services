const User = require("../models/User");
const Contact = require("../models/Contact");
const Inquiry = require("../models/Inquiry");
const Blog = require("../models/Blog");
const Project = require("../models/Project");
const { sendSuccess } = require("../utils/apiResponse");

const getDashboardStats = async (_req, res, next) => {
  try {
    const [users, contacts, inquiries, blogs, projects] = await Promise.all([
      User.countDocuments(),
      Contact.countDocuments(),
      Inquiry.countDocuments(),
      Blog.countDocuments(),
      Project.countDocuments(),
    ]);

    return sendSuccess(res, 200, "Dashboard stats", {
      users,
      contacts,
      inquiries,
      blogs,
      projects,
    });
  } catch (err) {
    next(err);
  }
};

const getUsers = async (_req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Users fetched", users);
  } catch (err) {
    next(err);
  }
};

module.exports = { getDashboardStats, getUsers };