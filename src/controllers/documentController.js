const { collections } = require("../config/db");

const saveResume = async (req, res) => {
  const result = await collections.resumes.insertOne(req.body);
  res.send({ result, message: "success" });
};

const saveCoverLetter = async (req, res) => {
  const result = await collections.coverLetters.updateOne(
    { userEmail: req.params.email },
    { $set: req.body },
    { upsert: true },
  );
  res.send(result);
};

const getCoverLetter = async (req, res) => {
  const result = await collections.coverLetters.findOne({
    userEmail: req.params.email,
  });
  res.send(result);
};

module.exports = { saveResume, saveCoverLetter, getCoverLetter };
