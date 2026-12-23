const jwt = require("jsonwebtoken");
const { ObjectId } = require("mongodb");
const { collections } = require("../config/db");

// Save the user and issue a login token
const saveUser = async (req, res) => {
  const { email } = req.params;
  // only these fields, so nobody can give themselves a role
  const user = { email };
  if (typeof req.body.name === "string") user.name = req.body.name;

  const result = await collections.users.updateOne(
    { email },
    { $set: user },
    { upsert: true },
  );
  const token = jwt.sign({ email }, process.env.JWT_TOKEN);
  res.send({ result, token, message: "200" });
};

const getUserByEmail = async (req, res) => {
  const result = await collections.users.findOne({ email: req.params.email });
  res.send(result);
};

const getCurrentUser = (req, res) => {
  res.send({ _id: req.userId, email: req.user.email, name: req.user.name });
};

// Public details only, used to show who a chat is with
const getUserById = async (req, res) => {
  const user = await collections.users.findOne(
    { _id: new ObjectId(req.params.id) },
    { projection: { name: 1, img: 1 } },
  );
  res.json(user);
};

// List users, filtered by the query string, e.g. ?role=admin
const getUsers = async (req, res) => {
  const result = await collections.users.find(req.query).toArray();
  res.send(result);
};

// Updates only the listed fields, so nobody can change their own role
const updateFields = (fields) => async (req, res) => {
  const changes = {};
  for (const field of fields) {
    const value = req.body[field];
    if (["string", "number"].includes(typeof value)) changes[field] = value;
  }
  if (Object.keys(changes).length === 0) {
    return res.status(400).send({ message: "nothing to update" });
  }
  const result = await collections.users.updateOne(
    { email: req.params.email },
    { $set: changes },
  );
  res.send(result);
};

module.exports = {
  saveUser,
  getUserByEmail,
  getCurrentUser,
  getUserById,
  getUsers,
  updateProfile: updateFields(["name", "number"]),
  updateImage: updateFields(["img"]),
};
