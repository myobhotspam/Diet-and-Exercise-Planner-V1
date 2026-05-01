require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env")
});

const Hapi = require("@hapi/hapi");
const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/auth");
const dietRoutes = require("./routes/diet");
const workoutRoutes = require("./routes/workout");
const progressRoutes = require("./routes/progress");

console.log("MONGO_URI:", process.env.MONGO_URI);

const start = async () => {
  await connectDB();

const server = Hapi.server({
  port: process.env.PORT || 5000,
  host: "0.0.0.0",
  routes: {
    cors: {
      origin: ["*"]
    }
  }
});

  // Routes
  server.route([...authRoutes, ...dietRoutes, ...workoutRoutes, ...progressRoutes]);

  // Global error logging
  server.ext('onPreResponse', (request, h) => {
    if (request.response instanceof Error) {
      console.error("ERROR:", request.response);
    }
    return h.continue;
  });

  await server.start();

  console.log("Server running on:", server.info.uri);
};

start();