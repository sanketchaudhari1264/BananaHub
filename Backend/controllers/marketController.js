const Market = require("../models/marketModel");

// Create Market
const createMarket = async (req, res) => {
  try {
    const market = await Market.create(req.body);

    res.status(201).json({
      success: true,
      message: "Market data added successfully",
      data: market,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Markets
const getMarkets = async (req, res) => {
  try {
    const markets = await Market.find().sort({ date: -1 });

    res.status(200).json({
      success: true,
      data: markets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Market
const updateMarket = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedMarket = await Market.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedMarket) {
      return res.status(404).json({
        success: false,
        message: "Market data not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Market data updated successfully",
      data: updatedMarket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Market
const deleteMarket = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedMarket = await Market.findByIdAndDelete(id);

    if (!deletedMarket) {
      return res.status(404).json({
        success: false,
        message: "Market data not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Market data deleted successfully",
      data: deletedMarket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// NEW: Set Market Rate (Admin only)
const setRate = async (req, res) => {
  try {
    const { id } = req.params;
    const { rate } = req.body;

    // Validate rate input
    if (rate === undefined || rate === null || typeof rate !== 'number') {
      return res.status(400).json({
        success: false,
        message: "Rate must be a valid number",
      });
    }

    if (rate <= 0) {
      return res.status(400).json({
        success: false,
        message: "Rate must be greater than 0",
      });
    }

    const updatedMarket = await Market.findByIdAndUpdate(
      id,
      { rate },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedMarket) {
      return res.status(404).json({
        success: false,
        message: "Market not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Market rate updated successfully",
      data: updatedMarket,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createMarket,
  getMarkets,
  updateMarket,
  deleteMarket,
  setRate,
};