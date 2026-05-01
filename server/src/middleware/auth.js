const jwt = require("jsonwebtoken");

// Middleware to protect routes
module.exports = (request, h) => {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      return h.response({ error: "No token provided" }).code(401).takeover();
    }

    // Remove "Bearer " prefix if present
    const token = authHeader.replace("Bearer ", "");

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request
    request.user = decoded;

    return h.continue;

  } catch (err) {
    return h.response({ error: "Invalid token" }).code(401).takeover();
  }
};