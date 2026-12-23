const express = require("express");
const chat = require("../controllers/chatController");
const verifyJwt = require("../middleware/verifyJwt");
const loadUser = require("../middleware/loadUser");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();
const member = [verifyJwt, loadUser];

router.get("/admin/chat/:id", member, asyncHandler(chat.getChats));
router.get(
  "/admin/chat/find/:firstId/:secondId",
  member,
  asyncHandler(chat.findChat),
);
router.post("/admin/chat", member, asyncHandler(chat.createChat));
router.get("/message/:chatId", member, asyncHandler(chat.getMessages));
router.post("/message", member, asyncHandler(chat.createMessage));

module.exports = router;
