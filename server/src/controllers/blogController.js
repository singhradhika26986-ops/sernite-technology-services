const Blog = require("../models/Blog");
const { sendSuccess, sendError } = require("../utils/apiResponse");

const getPublishedBlogs = async (_req, res, next) => {
  try {
    const blogs = await Blog.find({ isPublished: true }).sort({ publishedAt: -1, createdAt: -1 });
    return sendSuccess(res, 200, "Blogs fetched", blogs);
  } catch (err) {
    next(err);
  }
};

const getAllBlogsAdmin = async (_req, res, next) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    return sendSuccess(res, 200, "All blogs fetched", blogs);
  } catch (err) {
    next(err);
  }
};

const createBlog = async (req, res, next) => {
  try {
    const coverImage = req.file ? `/uploads/${req.file.filename}` : req.body.coverImage || "";
    const isPublished = req.body.isPublished === true || req.body.isPublished === "true";

    const blog = await Blog.create({
      ...req.body,
      coverImage,
      author: req.user._id,
      isPublished,
      publishedAt: isPublished ? new Date() : null,
    });
    return sendSuccess(res, 201, "Blog created", blog);
  } catch (err) {
    next(err);
  }
};

const updateBlog = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (req.file) updates.coverImage = `/uploads/${req.file.filename}`;
    if (updates.isPublished === true || updates.isPublished === "true") {
      updates.isPublished = true;
      updates.publishedAt = updates.publishedAt || new Date();
    }

    const blog = await Blog.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!blog) return sendError(res, 404, "Blog not found");
    return sendSuccess(res, 200, "Blog updated", blog);
  } catch (err) {
    next(err);
  }
};

const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return sendError(res, 404, "Blog not found");
    return sendSuccess(res, 200, "Blog deleted");
  } catch (err) {
    next(err);
  }
};

module.exports = { getPublishedBlogs, getAllBlogsAdmin, createBlog, updateBlog, deleteBlog };