const express = require("express");
const router = express.Router();

const {
  addFood,
  getFoods,
  acceptFood,
  markCollected
} = require("../controllers/foodController");

const auth = require("../middleware/authMiddleware");

router.post("/add", auth, addFood);
router.get("/", auth, getFoods);
router.put("/accept/:id", auth, acceptFood);
router.put("/collect/:id", auth, markCollected);

module.exports = router;