const express = require("express");

const {
  createMarket,
  getMarkets,
  updateMarket,
  deleteMarket,
  setRate,
} = require("../controllers/marketController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createMarket);
router.get("/", getMarkets);
router.put("/:id", authMiddleware, updateMarket);
router.delete("/:id", authMiddleware, deleteMarket);

// NEW: Admin rate update endpoint
router.put("/:id/rate", authMiddleware, setRate);

module.exports = router;