const { ObjectId } = require("mongodb");
const { collections } = require("../config/db");

const forbid = (res) => res.status(403).send({ message: "forbidden access" });

const isChatMember = async (chatId, userId) => {
  if (typeof chatId !== "string" || !ObjectId.isValid(chatId)) return false;
  const chat = await collections.chats.findOne({
    _id: new ObjectId(chatId),
    members: { $in: [userId] },
  });
  return Boolean(chat);
};

const getChats = async (req, res) => {
  if (req.params.id !== req.userId) return forbid(res);
  const result = await collections.chats
    .find({ members: { $in: [req.userId] } })
    .toArray();
  res.json(result);
};

const findChat = async (req, res) => {
  const { firstId, secondId } = req.params;
  if (![firstId, secondId].includes(req.userId)) return forbid(res);
  const result = await collections.chats.findOne({
    members: { $all: [firstId, secondId] },
  });
  res.json(result);
};

const createChat = async (req, res) => {
  const { receiverId } = req.body;
  if (typeof receiverId !== "string") {
    return res.status(400).send({ message: "receiverId is required" });
  }
  const result = await collections.chats.insertOne({
    members: [req.userId, receiverId],
  });
  res.send(result);
};

const getMessages = async (req, res) => {
  const { chatId } = req.params;
  if (!(await isChatMember(chatId, req.userId))) return forbid(res);
  const result = await collections.messages.find({ chatId }).toArray();
  res.json(result);
};

const createMessage = async (req, res) => {
  const { chatId, text } = req.body;
  if (!(await isChatMember(chatId, req.userId))) return forbid(res);
  const result = await collections.messages.insertOne({
    chatId,
    senderId: req.userId,
    text,
  });
  res.json(result);
};

module.exports = {
  getChats,
  findChat,
  createChat,
  getMessages,
  createMessage,
};
