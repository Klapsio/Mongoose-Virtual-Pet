const express = require("express");
const Pet = require("../models/Pet");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/pet", auth, async (req, res) => {
  const pet = await Pet.findOne({ userId: req.session.userId });

  pet.applyTimeDecay();
  await pet.save();

  res.render("pet", { pet });
});

router.post("/feed", auth, async (req, res) => {
  const pet = await Pet.findOne({ userId: req.session.userId });

  pet.hunger = Math.max(0, pet.hunger - 10);
  await pet.save();

  res.redirect("/pet");
});

router.post("/play", auth, async (req, res) => {
  const pet = await Pet.findOne({ userId: req.session.userId });

  pet.happiness = Math.min(100, pet.happiness + 10);
  pet.energy = Math.max(0, pet.energy - 5);

  await pet.save();
  res.redirect("/pet");
});

router.post("/sleep", auth, async (req, res) => {
  const pet = await Pet.findOne({ userId: req.session.userId });

  pet.energy = Math.min(100, pet.energy + 15);
  await pet.save();

  res.redirect("/pet");
});

module.exports = router;