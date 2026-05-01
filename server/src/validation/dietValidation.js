// Import Joi
const Joi = require("joi");

// Schema for validating diet plan input
const dietSchema = Joi.object({
  // Meal fields are optional but must be strings if provided
  breakfast: Joi.string().allow("").optional(),
  lunch: Joi.string().allow("").optional(),
  dinner: Joi.string().allow("").optional(),
  snacks: Joi.string().allow("").optional(),

  // Calories must be a non-negative number if provided
  calories: Joi.number()
    .min(0)
    .optional()
    .messages({
      "number.base": "Calories must be a number",
      "number.min": "Calories cannot be negative"
    })
});

// Export schema
module.exports = { dietSchema };