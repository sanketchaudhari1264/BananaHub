const express = require("express");

const {
  createMarket,
  getMarkets,
  updateMarket,
  deleteMarket,
} = require("../controllers/marketController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createMarket);
router.get("/", getMarkets);
router.put("/:id", authMiddleware, updateMarket);
router.delete("/:id", authMiddleware, deleteMarket);

module.exports = router;