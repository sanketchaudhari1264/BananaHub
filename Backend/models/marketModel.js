const mongoose = require("mongoose");

const marketSchema = new mongoose.Schema(
  {
    marketName: {
      type: String,
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    minPrice: {
      type: Number,
      required: true,
    },

    currentPrice: {
      type: Number,
      required: true,
    },

    maxPrice: {
      type: Number,
      required: true,
    },

    // Admin-editable rate multiplier (default 1 = no change)
    rate: {
      type: Number,
      default: 1,
      required: true,
      min: 0.01,
    },

    vehiclesIn: {
      type: Number,
      default: 0,
    },

    vehiclesSold: {
      type: Number,
      default: 0,
    },

    yesterdayMinPrice: {
      type: Number,
      default: 0,
    },

    yesterdayCurrentPrice: {
      type: Number,
      default: 0,
    },

    yesterdayMaxPrice: {
      type: Number,
      default: 0,
    },

    todayChange: {
      type: String,
      default: "No change",
    },

    receiptImage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Market = mongoose.model("Market", marketSchema);

module.exports = Market;