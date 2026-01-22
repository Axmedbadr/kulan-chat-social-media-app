const express = require("express");
require("dotenv").config();
const userRoutes = require("./routes/userRoute");
const { connectDb } = require("./config/db");

const app = express();

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// routes
app.use("/Kulan/users", userRoutes);

const port = process.env.PORT || 5000;

connectDb();

app.listen(port, () => {
  console.log(`I am running on port ${port}`);
});
