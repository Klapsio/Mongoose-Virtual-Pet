const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
  name: String,
  hunger: { type: Number, default: 50, min: 0, max: 100 },
  happiness: { type: Number, default: 50, min: 0, max: 100 },
  energy: { type: Number, default: 50, min: 0, max: 100 },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now }
});

petSchema.methods.applyTimeDecay = function () {
  this.hunger = Math.min(100, this.hunger + 1);
  this.energy = Math.max(0, this.energy - 1);
  this.happiness = Math.max(0, this.happiness - 1);
};

module.exports = mongoose.model("Pet", petSchema);