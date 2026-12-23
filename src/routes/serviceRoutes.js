const express = require("express");
const service = require("../controllers/serviceController");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get("/services", asyncHandler(service.getServices));
router.get("/services/:id", asyncHandler(service.getServiceById));

module.exports = router;
