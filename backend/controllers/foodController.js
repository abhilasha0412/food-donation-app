const Food = require("../models/Food");

// Add food
const addFood = async (req, res) => {
  try {
    const { foodName, quantity, location } = req.body;

    const food = new Food({
      foodName,
      quantity,
      location,
      donorId: req.user.id
    });

    await food.save();
    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get food
const getFoods = async (req, res) => {
  try {
    const foods = await Food.find().populate("donorId", "name location");
    res.json(foods);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Accept food
const acceptFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    food.status = "accepted";
    food.ngoId = req.user.id;

    await food.save();

    res.json(food);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mark collected
const markCollected = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    food.status = "collected";

    await food.save();

    res.json(food);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  addFood,
  getFoods,
  acceptFood,
  markCollected
};