const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const marketRoutes = require("./routes/marketRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/market", marketRoutes);
app.use("/api/admin", adminRoutes);
connectDB();

// Test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "BananaHub Backend is running",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`BananaHub Backend running on http://localhost:${PORT}`);
});