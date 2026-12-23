const express = require("express");
const quiz = require("../controllers/quizController");
const verifyJwt = require("../middleware/verifyJwt");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get("/quiz", asyncHandler(quiz.getQuestions));
router.post("/addQuiz", verifyJwt, asyncHandler(quiz.addQuestion));
router.put("/quiz/:email", verifyJwt, asyncHandler(quiz.saveResult));
router.get("/quizResult", verifyJwt, asyncHandler(quiz.getLeaderboard));
router.get("/quizResult/:email", verifyJwt, asyncHandler(quiz.getResult));

module.exports = router;
