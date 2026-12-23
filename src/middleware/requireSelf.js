// Use after verifyJwt. Users can only change their own data.
const requireSelf = (req, res, next) => {
  if (req.decoded.email !== req.params.email) {
    return res.status(403).send({ message: "forbidden access" });
  }
  next();
};

module.exports = requireSelf;
