const stripe = require("../config/stripe");

const createPaymentIntent = async (req, res) => {
  const { price } = req.body;
  if (!price) {
    return res.status(400).send({ message: "price is required" });
  }
  const paymentIntent = await stripe.paymentIntents.create({
    amount: price * 100, // Stripe expects cents
    currency: "usd",
    payment_method_types: ["card"],
  });
  res.send({ clientSecret: paymentIntent.client_secret });
};

module.exports = { createPaymentIntent };
