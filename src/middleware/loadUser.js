const { collections } = require("../config/db");
const asyncHandler = require("../utils/asyncHandler");

// Use after verifyJwt. Sets req.user and req.userId for the logged-in user.
const loadUser = asyncHandler(async (req, res, next) => {
  const user = await collections.users.findOne({ email: req.decoded.email });
  if (!user) {
    return res.status(403).send({ message: "forbidden access" });
  }
  req.user = user;
  req.userId = user._id.toString();
  next();
});

module.exports = loadUser;
