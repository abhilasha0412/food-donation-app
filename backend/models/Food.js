const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    foodName: { type: String, required: true },
    quantity: { type: String, required: true },
    location: { type: String, required: true },
    donorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    ngoId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    status: {
      type: String,
      enum: ["available", "accepted", "collected"],
      default: "available"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", foodSchema);