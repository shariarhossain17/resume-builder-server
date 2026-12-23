const { collections } = require("../config/db");
const asyncHandler = require("../utils/asyncHandler");

// Use after verifyJwt
const verifyAdmin = asyncHandler(async (req, res, next) => {
  const user = await collections.users.findOne({ email: req.decoded.email });
  if (user?.role !== "admin") {
    return res.status(403).send({ message: "forbidden access" });
  }
  next();
});

module.exports = verifyAdmin;
