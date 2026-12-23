const { ObjectId } = require("mongodb");
const { collections } = require("../config/db");

const getServices = async (req, res) => {
  const result = await collections.services.find().toArray();
  res.send(result);
};

const getServiceById = async (req, res) => {
  const result = await collections.services.findOne({
    _id: new ObjectId(req.params.id),
  });
  res.send(result);
};

module.exports = { getServices, getServiceById };
