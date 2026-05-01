const mongoose = require("mongoose");

// Define schema for user collection
const userSchema = new mongoose.Schema({
  // User email (should be unique ideally)
  email: {
  type: String,
  unique: true
},

  // Hashed password
  password: String,

  // Embedded profile object
  profile: {
    age: Number,
    height: Number,
    weight: Number,
    goal: String // e.g., "lose weight", "gain muscle"
  }
});

// Export model to use in routes/controllers
module.exports = mongoose.model("User", userSchema);