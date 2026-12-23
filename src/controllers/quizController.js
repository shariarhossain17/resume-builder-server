const { collections } = require("../config/db");

const getQuestions = async (req, res) => {
  const result = await collections.quizQuestions.find().toArray();
  res.send(result);
};

const addQuestion = async (req, res) => {
  const result = await collections.quizQuestions.insertOne(req.body);
  res.send(result);
};

const saveResult = async (req, res) => {
  const result = await collections.quizMarks.updateOne(
    { email: req.params.email },
    { $set: req.body },
    { upsert: true },
  );
  res.send(result);
};

const getResult = async (req, res) => {
  const result = await collections.quizMarks.findOne({
    email: req.params.email,
  });
  res.send(result);
};

// Top 20 results
const getLeaderboard = async (req, res) => {
  const result = await collections.quizMarks
    .find({})
    .sort({ marks: -1 })
    .limit(20)
    .toArray();
  res.send(result);
};

module.exports = {
  getQuestions,
  addQuestion,
  saveResult,
  getResult,
  getLeaderboard,
};
