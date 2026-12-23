const express = require("express");
const review = require("../controllers/reviewController");
const verifyJwt = require("../middleware/verifyJwt");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get("/reviews", asyncHandler(review.getReviews));
router.post("/reviews", verifyJwt, asyncHandler(review.createReview));

module.exports = router;
