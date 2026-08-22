const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    if (error.message.includes("IP") || error.message.includes("whitelist") || error.message.includes("Could not connect")) {
      console.warn("Hint: Make sure your current IP address is whitelisted in MongoDB Atlas (Network Access -> Add IP Address).");
    }
  }
};

module.exports = connectDB;