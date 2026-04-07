const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const Pet = require("../models/Pet");

const router = express.Router();

router.get("/register", (req, res) => res.render("register"));

router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hash = await bcrypt.hash(password, 10);

  const user = new User({ username, password: hash });
  await user.save();

  const pet = new Pet({ name: "Fluffy", userId: user._id });
  await pet.save();

  res.redirect("/login");
});

router.get("/login", (req, res) => res.render("login"));

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });

  if (!user) return res.send("User not found");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.send("Wrong password");

  req.session.userId = user._id;
  res.redirect("/pet");
});

router.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

module.exports = router;