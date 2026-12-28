const express = require("express");
const Blog = require("../models/Blog");
const { sendSuccess, sendError } = require("../utils/apiResponse");
const router = express.Router();

router.get("/:slug", async (req, res, next) => {
  try {
    const article = await Blog.findOne({ slug: req.params.slug.toLowerCase(), isPublished: true });
    if (!article) return sendError(res, 404, "Article not found");
    return sendSuccess(res, 200, "Article fetched", article);
  } catch (err) {
    next(err);
  }
});

module.exports = router;