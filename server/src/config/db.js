// Import mongoose to interact with MongoDB
const mongoose = require("mongoose");

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    // Connect using URI from .env file
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");
  } catch (err) {
    // Log error and exit process if connection fails
    console.error("Database connection failed:", err);
    process.exit(1);
  }
};

module.exports = connectDB;