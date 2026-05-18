const mongoose = require("mongoose");
require("dotenv").config();
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const User = require("./model/UserModel");

const migrate = async () => {
    try {
        const uri = process.env.MONGO_URL;
        if (!uri) {
            throw new Error("MONGO_URL not found in .env");
        }
        await mongoose.connect(uri);
        console.log("Connected to MongoDB for migration");

        // 1. Get a user to assign data to
        const targetUser = await User.findOne({});
        if (!targetUser) {
            console.log("No users found. Please create a user first via /signup (run backend and frontend to do this).");
            process.exit(1);
        }
        console.log(`Migrating data to user: ${targetUser.username} (${targetUser.email})`);

        // 2. Update collections
        const models = [
            { model: HoldingsModel, name: "Holdings" },
            { model: PositionsModel, name: "Positions" },
            { model: OrdersModel, name: "Orders" }
        ];

        for (const { model, name } of models) {
            const result = await model.updateMany(
                { user: { $exists: false } }, // Only update if user field is missing
                { $set: { user: targetUser._id } }
            );
            console.log(`Updated ${result.modifiedCount} documents in ${name}`);
        }

        console.log("Migration complete!");
        process.exit(0);
    } catch (error) {
        console.error("Migration failed:", error);
        process.exit(1);
    }
};

migrate();
