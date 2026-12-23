const express = require("express");
const payment = require("../controllers/paymentController");
const verifyJwt = require("../middleware/verifyJwt");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.post(
  "/create-payment-intent",
  verifyJwt,
  asyncHandler(payment.createPaymentIntent),
);

module.exports = router;
