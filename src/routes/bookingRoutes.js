const express = require("express");
const booking = require("../controllers/bookingController");
const verifyJwt = require("../middleware/verifyJwt");
const verifyAdmin = require("../middleware/verifyAdmin");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.post("/booking", asyncHandler(booking.createBooking));
router.get(
  "/booking-service",
  verifyJwt,
  verifyAdmin,
  asyncHandler(booking.getBookings),
);
router.get(
  "/order/:email",
  verifyJwt,
  asyncHandler(booking.getBookingsByEmail),
);
router.patch(
  "/paidstatus/:id",
  verifyJwt,
  verifyAdmin,
  asyncHandler(booking.markBookingPaid),
);

module.exports = router;
