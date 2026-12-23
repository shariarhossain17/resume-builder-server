const { collections } = require("../config/db");

// Admins have role "admin". Experts have writer "expert".
const setField = (field, value) => async (req, res) => {
  const result = await collections.users.updateOne(
    { email: req.params.email },
    { $set: { [field]: value } },
  );
  res.send(result);
};

const checkField = (field, value) => async (req, res) => {
  const user = await collections.users.findOne({ email: req.params.email });
  res.send(user?.[field] === value);
};

module.exports = {
  isAdmin: checkField("role", "admin"),
  makeAdmin: setField("role", "admin"),
  removeAdmin: setField("role", ""),
  isExpert: checkField("writer", "expert"),
  makeExpert: setField("writer", "expert"),
  removeExpert: setField("writer", ""),
};
