const express = require("express");
const user = require("../controllers/userController");
const verifyFirebaseUser = require("../middleware/verifyFirebaseUser");
const verifyJwt = require("../middleware/verifyJwt");
const requireSelf = require("../middleware/requireSelf");
const loadUser = require("../middleware/loadUser");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.put("/users/:email", verifyFirebaseUser, asyncHandler(user.saveUser));
router.get("/user/:email", asyncHandler(user.getUserByEmail));
router.get("/single/user/:email", verifyJwt, asyncHandler(user.getUserByEmail));
router.get("/me", verifyJwt, loadUser, user.getCurrentUser);
router.get("/conversationuser/:id", verifyJwt, asyncHandler(user.getUserById));
router.get("/all-users", verifyJwt, asyncHandler(user.getUsers));
router.patch(
  "/profile/update/:email",
  verifyJwt,
  requireSelf,
  asyncHandler(user.updateProfile),
);
router.patch(
  "/user/image/:email",
  verifyJwt,
  requireSelf,
  asyncHandler(user.updateImage),
);

module.exports = router;
