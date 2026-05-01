const mongoose = require("mongoose");

// Schema for storing diet plans
const dietSchema = new mongoose.Schema({
  // Reference to the user who owns this plan
  userId: {
  type: mongoose.Schema.Types.ObjectId,
  required: true
},

  breakfast: String,
  lunch: String,
  dinner: String,
  snacks: String,

  // Optional calorie tracking
  calories: Number,

  // Automatically store date when created
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Diet", dietSchema);