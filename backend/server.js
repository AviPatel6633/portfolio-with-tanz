require("dotenv").config();

const logger = require("./src/utils/logger");

const REQUIRED_ENV = ["MONGO_URI", "JWT_SECRET"];
const missing = REQUIRED_ENV.filter((k) => !process.env[k]);
if (missing.length) {
  console.error(`Missing required environment variables: ${missing.join(", ")}. See .env.example.`);
  process.exit(1);
}
if (process.env.NODE_ENV === "production" && process.env.JWT_SECRET.length < 32) {
  console.error("JWT_SECRET must be at least 32 characters in production.");
  process.exit(1);
}

process.on("uncaughtException", (error) => {
  logger.error(`Uncaught exception: ${error.stack || error}`);
  process.exit(1);
});
process.on("unhandledRejection", (reason) => {
  logger.error(`Unhandled rejection: ${reason?.stack || reason}`);
  process.exit(1);
});

const mongoose = require("mongoose");
const app = require("./app");
const connectDB = require("./src/config/db");
const { ensureOwnerIsAdmin } = require("./src/modules/auth/auth.service");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    const promoted = await ensureOwnerIsAdmin();
    if (promoted) logger.info(`Granted admin role to existing account ${promoted}`);

    const server = app.listen(PORT, () => logger.info(`🚀 Server running on port ${PORT}`));

    const shutdown = async (signal) => {
      logger.info(`${signal} received, shutting down...`);
      server.close(async () => {
        await mongoose.connection.close();
        process.exit(0);
      });
    };
    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    logger.error(`Server failed to start: ${error.message}`);
    process.exit(1);
  }
};

startServer();
