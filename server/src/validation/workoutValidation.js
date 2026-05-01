const Joi = require("joi");

// Schema for each exercise block
const exerciseSchema = Joi.object({
  name: Joi.string().required()
});

// Schema for each day
const daySchema = Joi.object({
  day: Joi.string().required(),
  exercises: Joi.array()
    .items(Joi.string().required())
    .default([])
});

// Main workout schema
const workoutSchema = Joi.object({
  days: Joi.array()
    .items(daySchema)
    .required()
});

module.exports = { workoutSchema };