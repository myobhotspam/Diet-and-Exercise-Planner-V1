// Import Joi for schema validation
const Joi = require("joi");

// Schema for validating user signup input
const signupSchema = Joi.object({
  // Email must be a valid format and is required
  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Email must be valid",
      "any.required": "Email is required"
    }),

  // Password must be at least 6 characters
  password: Joi.string()
    .min(6)
    .required()
    .messages({
      "string.min": "Password must be at least 6 characters",
      "any.required": "Password is required"
    })
});

// Schema for validating login input
const loginSchema = Joi.object({
  // Email must be valid and provided
  email: Joi.string().email().required(),

  // Password must be provided
  password: Joi.string().required()
});

// Export schemas for use in routes
module.exports = { signupSchema, loginSchema };