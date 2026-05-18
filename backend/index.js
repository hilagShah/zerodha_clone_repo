require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoute = require("./Routes/AuthRoute");
const { userVerification } = require("./Middlewares/AuthMiddleware");
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const User = require("./model/UserModel");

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

app.get("/addholdings", userVerification, async (req, res) => {
  const allHoldings = await HoldingsModel.find({ user: req.user.id });
  res.json(allHoldings);
});

app.get("/addpositions", userVerification, async (req, res) => {
  const allPositions = await PositionsModel.find({ user: req.user.id });
  res.json(allPositions);
});

app.get("/userFunds", userVerification, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({ funds: user.funds || 0 });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
});

app.post("/addFunds", userVerification, async (req, res) => {
  try {
    const { amount } = req.body;
    const user = await User.findById(req.user.id);
    user.funds = (user.funds || 0) + Number(amount);
    await user.save();
    res.json({ funds: user.funds });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
});

app.post("/newOrder", userVerification, async (req, res) => {
  try {
    const orderData = req.body;
    const user = await User.findById(req.user.id);
    const totalCost = orderData.price * orderData.qty;

    if (orderData.mode === "BUY") {
      if ((user.funds || 0) < totalCost) {
        return res.status(400).json({ error: "Insufficient funds" });
      }
      user.funds = (user.funds || 0) - totalCost;
    }

    const newOrder = new OrdersModel({
      name: orderData.name,
      qty: orderData.qty,
      price: orderData.price,
      mode: orderData.mode,
      user: req.user.id,
    });

    await newOrder.save();

    // Update Holdings
    const existingHolding = await HoldingsModel.findOne({
      user: req.user.id,
      name: orderData.name
    });

    if (orderData.mode === "BUY") {
      if (existingHolding) {
        // Update existing holding
        const newQty = existingHolding.qty + parseInt(orderData.qty);
        const newAvg = ((existingHolding.avg * existingHolding.qty) + (orderData.price * orderData.qty)) / newQty;

        existingHolding.qty = newQty;
        existingHolding.avg = newAvg;
        await existingHolding.save();
      } else {
        // Create new holding
        const newHolding = new HoldingsModel({
          user: req.user.id,
          name: orderData.name,
          qty: orderData.qty,
          avg: orderData.price,
          price: orderData.price,
          net: "+0%",
          day: "+0%",
        });
        await newHolding.save();
      }
    } else if (orderData.mode === "SELL") {
      if (existingHolding) {
        if (existingHolding.qty >= orderData.qty) {
          existingHolding.qty -= parseInt(orderData.qty);
          if (existingHolding.qty === 0) {
            await HoldingsModel.deleteOne({ _id: existingHolding._id });
          } else {
            await existingHolding.save();
          }
          user.funds = (user.funds || 0) + totalCost;
        } else {
          return res.status(400).json({ error: "Insufficient quantity to sell" });
        }
      } else {
        return res.status(400).json({ error: "Holding not found to sell" });
      }
    }

    await user.save();

    res.json({ message: "Order added successfully" });
  } catch (error) {
    console.error("Error in /newOrder:", error);
    res.status(500).send("Internal Server Error");
  }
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
