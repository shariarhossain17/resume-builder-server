const express = require("express");
const blog = require("../controllers/blogController");
const verifyJwt = require("../middleware/verifyJwt");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get("/all-blog", asyncHandler(blog.getBlogs));
router.get("/blog/:id", asyncHandler(blog.getBlogById));
router.patch("/blog/:id", verifyJwt, asyncHandler(blog.updateBlog));
router.get("/blogs/:email", verifyJwt, asyncHandler(blog.getBlogsByEmail));
router.post("/blogs", verifyJwt, asyncHandler(blog.createBlog));
router.delete("/blogs/:id", verifyJwt, asyncHandler(blog.deleteBlog));
router.put("/like/:userId", verifyJwt, asyncHandler(blog.likeBlog));
router.put("/unlike/:userId", verifyJwt, asyncHandler(blog.unlikeBlog));

module.exports = router;
