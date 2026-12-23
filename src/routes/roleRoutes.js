const express = require("express");
const role = require("../controllers/roleController");
const { getUsers } = require("../controllers/userController");
const verifyJwt = require("../middleware/verifyJwt");
const verifyAdmin = require("../middleware/verifyAdmin");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get("/admin", verifyJwt, verifyAdmin, asyncHandler(getUsers));
router.get("/admin/:email", verifyJwt, asyncHandler(role.isAdmin));
router.put(
  "/users/admin/:email",
  verifyJwt,
  verifyAdmin,
  asyncHandler(role.makeAdmin),
);
router.patch(
  "/remove-admin/:email",
  verifyJwt,
  verifyAdmin,
  asyncHandler(role.removeAdmin),
);
router.get("/expert", verifyJwt, asyncHandler(getUsers));
router.get("/expert/:email", asyncHandler(role.isExpert));
router.put(
  "/users/expert/:email",
  verifyJwt,
  verifyAdmin,
  asyncHandler(role.makeExpert),
);
router.patch(
  "/remove-expert/:email",
  verifyJwt,
  verifyAdmin,
  asyncHandler(role.removeExpert),
);

module.exports = router;
