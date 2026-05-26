require("dotenv").config();

process.on("uncaughtException", (error) => {
  console.error("CRITICAL UNCAUGHT EXCEPTION:", error);
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  console.error("CRITICAL UNHANDLED REJECTION:", reason);
  process.exit(1);
});

console.log("==> Starting server.js");
const app = require("./app");
console.log("==> App required");
const connectDB = require("./src/config/db");
console.log("==> DB required");
const logger = require("./src/utils/logger");
console.log("==> Logger required");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  console.log("==> Calling connectDB...");
  // await connectDB(); // wait for DB
  // app.listen(PORT, () => {
  //   logger.info(`🚀 Server running on port ${PORT}`);
  // });

  try {
    await connectDB();

    app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    logger.error(`Server failed to start: ${error.message}`);
  }
};

startServer();

process.on("SIGINT", async () => {
  logger.info("Shutting down server...");
  await require("mongoose").connection.close();
  process.exit(0);
});

// connectDB();
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });
