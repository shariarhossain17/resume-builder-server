const express = require("express");

const router = express.Router();

router.use(require("./userRoutes"));
router.use(require("./roleRoutes"));
router.use(require("./blogRoutes"));
router.use(require("./reviewRoutes"));
router.use(require("./serviceRoutes"));
router.use(require("./bookingRoutes"));
router.use(require("./paymentRoutes"));
router.use(require("./documentRoutes"));
router.use(require("./quizRoutes"));
router.use(require("./chatRoutes"));

module.exports = router;
