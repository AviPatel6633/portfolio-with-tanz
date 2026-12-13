const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

const routes = require("./src/routes");
const errorHandler = require("./src/middlewares/error.middleware");
const { apiLimiter } = require("./src/middlewares/rateLimit.middleware");
const ApiError = require("./src/utils/ApiError");
const { UPLOAD_DIR } = require("./src/modules/upload/upload.storage");

const app = express();
const isProd = process.env.NODE_ENV === "production";

// Needed behind Render/Railway/Heroku/Nginx so rate limiting and secure cookies see the real client.
app.set("trust proxy", Number(process.env.TRUST_PROXY ?? 1));

/* ===============================
   CORS: FRONTEND_URL can be a comma-separated list of allowed origins.
================================ */
const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""))
  .filter(Boolean);

const isLocalOrigin = (origin) => /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);

app.use(
  cors({
    origin: (origin, callback) => {
      // Requests without an Origin header (curl, server-to-server, same-origin GETs).
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin) || (!isProd && isLocalOrigin(origin))) {
        return callback(null, true);
      }
      return callback(new ApiError(403, `Origin ${origin} is not allowed by CORS`));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

/* ===============================
   Security & Utility Middlewares
================================ */
app.use(
  helmet({
    // Uploaded images are shown on the frontend domain.
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);
app.use(morgan(isProd ? "combined" : "dev"));
app.use(cookieParser());
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));

/* ===============================
   Static uploads (local storage driver)
================================ */
app.use(
  "/uploads",
  express.static(UPLOAD_DIR, {
    maxAge: "7d",
    setHeaders: (res) => res.setHeader("X-Content-Type-Options", "nosniff"),
  }),
);

/* ===============================
   Routes
================================ */
app.use("/api/v1", apiLimiter, routes);

app.use((req, res, next) => next(new ApiError(404, "Route not found")));
app.use(errorHandler);

module.exports = app;
