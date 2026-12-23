const express = require("express");
const document = require("../controllers/documentController");
const verifyJwt = require("../middleware/verifyJwt");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.post("/edit-resume/:email", asyncHandler(document.saveResume));
router.put(
  "/coverLetterInfo/:email",
  verifyJwt,
  asyncHandler(document.saveCoverLetter),
);
router.get(
  "/coverLetterInfo/:email",
  verifyJwt,
  asyncHandler(document.getCoverLetter),
);

module.exports = router;
