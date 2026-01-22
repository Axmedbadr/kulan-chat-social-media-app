const mongoose = require("mongoose");
require("dotenv").config();

const dburl = process.env.DP_URL;

const connectDb = async () => {
  try {
    await mongoose.connect(dburl);

    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.log("Error connecting to database:", error.message);
    process.exit(1);
  }
};

module.exports = { connectDb };
