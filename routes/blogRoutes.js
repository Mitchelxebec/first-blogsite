const express = require("express");
const router = express.Router();
const {
  blog_index,
  blog_details,
  blog_create_get,
  blog_create_post,
  blog_delete,
} = require("../controllers/blogController");

// GET Blog route
router.get("/", blog_index);

// POST Blog route
router.post("/", blog_create_post);

// Create route
router.get("/create", blog_create_get);

// GET a single blog post details
router.get("/:id", blog_details);

// DELETE specific blog
router.delete("/:id", blog_delete);

module.exports = router;
