const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema({
  userId: { type: String, required: true },

  days: [
    {
      day: String,
      exercises: [String]
    }
  ]
});

module.exports = mongoose.model("Workout", workoutSchema);