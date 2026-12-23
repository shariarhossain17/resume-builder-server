const { ObjectId } = require("mongodb");
const { collections } = require("../config/db");

const createBooking = async (req, res) => {
  const result = await collections.bookings.insertOne(req.body);
  res.send(result);
};

const getBookings = async (req, res) => {
  const result = await collections.bookings.find().toArray();
  res.send(result);
};

const getBookingsByEmail = async (req, res) => {
  const result = await collections.bookings
    .find({ email: req.params.email })
    .toArray();
  res.send(result);
};

const markBookingPaid = async (req, res) => {
  const result = await collections.bookings.updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: { paid: true } },
  );
  res.send(result);
};

module.exports = {
  createBooking,
  getBookings,
  getBookingsByEmail,
  markBookingPaid,
};
