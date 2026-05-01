const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Import Joi validation schemas
const { signupSchema, loginSchema } = require("../validation/authValidation");

module.exports = [
  {
    method: "POST",
    path: "/api/auth/signup",

    options: {
      // Validate incoming request payload using Joi
      validate: {
        payload: signupSchema,

        // Custom error handler for validation failures
        failAction: (request, h, err) => {
          // Return readable error message instead of default Hapi error
          return h.response({ error: err.message }).code(400).takeover();
        }
      }
    },

    

    // Route handler for creating a new user
    handler: async (req, h) => {

      const { email, password } = req.payload;

       const existing = await User.findOne({ email });
        if (existing) {
        return h.response({ error: "User already exists" }).code(400);
    }

      // Hash password before saving to database
      const hashed = await bcrypt.hash(password, 10);

      // Store user in database
      const user = await User.create({
        email,
        password: hashed
      });

      // Respond with created user
      return h.response({
          id: user._id,
          email: user.email
        }).code(201);
    }
  },

  {
    method: "POST",
    path: "/api/auth/login",

    options: {
      // Validate login input
      validate: {
        payload: loginSchema,

        // Handle validation errors
        failAction: (request, h, err) => {
          return h.response({ error: err.message }).code(400).takeover();
        }
      }
    },

    // Route handler for login
    handler: async (req, h) => {
      const { email, password } = req.payload;

      // Find user by email
      const user = await User.findOne({ email });

      // If user does not exist
      if (!user) {
        return h.response({ error: "User not found" }).code(404);
      }

      // Compare input password with stored hashed password
      const valid = await bcrypt.compare(password, user.password);

      if (!valid) {
        return h.response({ error: "Invalid password" }).code(400);
      }

      // Generate JWT token containing user ID
      const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET
      );

      // Send token back to client
      return { token };
    }
  }
];