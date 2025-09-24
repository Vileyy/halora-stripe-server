const express = require("express");
const Stripe = require("stripe");
const cors = require("cors");
require("dotenv").config();

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
});

app.use(cors());
app.use(express.json());

// Endpoint tạo PaymentIntent
app.post("/create-payment-intent", async (req, res) => {
  try {
    const { amount } = req.body; // số tiền gửi từ client
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount || 2000, // $20.00 (Stripe dùng đơn vị cents)
      currency: "usd",
      automatic_payment_methods: { enabled: true },
    });

    res.send({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(3000, () => {
  console.log("🚀 Stripe server running on http://localhost:3000");
});
