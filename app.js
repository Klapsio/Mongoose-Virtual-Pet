require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");

const authRoutes = require("./routes/authRoutes");
const petRoutes = require("./routes/petRoutes");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"));

app.use(authRoutes);
app.use(petRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server running");
});