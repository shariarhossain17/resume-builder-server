const { collections } = require("../config/db");

// Newest first
const getReviews = async (req, res) => {
  const reviews = await collections.reviews.find().toArray();
  res.send(reviews.reverse());
};

const createReview = async (req, res) => {
  const result = await collections.reviews.insertOne(req.body);
  res.send(result);
};

module.exports = { getReviews, createReview };
