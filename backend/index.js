require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoute = require("./Routes/AuthRoute");
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const app = express();
const PORT = process.env.PORT || 3006;
const uri = process.env.MONGO_URL;

/* ---------- MIDDLEWARES (ORDER MATTERS) ---------- */

app.use(cors({
  origin: "http://localhost:3000", // frontend origin
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

/* ---------- ROUTES ---------- */

app.use("/", authRoute);

app.get("/addholdings", async (req, res) => {
  const allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
});

app.get("/addpositions", async (req, res) => {
  const allPositions = await PositionsModel.find({});
  res.json(allPositions);
});

app.post("/addorders", async (req, res) => {
  const orderData = req.body;

  const newOrder = new OrdersModel({
    name: orderData.name,
    qty: orderData.qty,
    price: orderData.price,
    mode: orderData.mode,
  });

  await newOrder.save();
  res.send("Order added successfully");
});

/* ---------- SERVER & DB ---------- */

mongoose
  .connect(uri)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Backend server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error(err));
