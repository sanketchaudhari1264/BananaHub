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