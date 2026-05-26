const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");

const routes = require("./src/routes");
const errorHandler = require("./src/middlewares/error.middleware");
const ApiError = require("./src/utils/ApiError");

const app = express();

/* ===============================
   CORS Configuration
================================ */
const allowedOrigins = [
  "https://avipatel-portfolio.vercel.app",
  "http://localhost:5173",
  "http://localhost:3000",
];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    // Check if the origin matches any in our allowedOrigins or is a local address
    if (
      allowedOrigins.includes(origin) || 
      origin.startsWith("http://localhost:") || 
      origin.startsWith("http://127.0.0.1:") ||
      origin === process.env.FRONTEND_URL
    ) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};

/* ===============================
   Security & Utility Middlewares
================================ */
app.use(cors(corsOptions));
app.use(helmet());
app.use(morgan("dev"));
app.use(cookieParser());

/* ===============================
   Body Parsers
================================ */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("query parser", "extended");

/* ===============================
   Routes
================================ */
app.use("/api/v1", routes);

/* ===============================
   404 Route Handler
================================ */
app.use((req, res, next) => {
  next(new ApiError(404, "Route not found"));
});

/* ===============================
   Global Error Handler
================================ */
app.use(errorHandler);

module.exports = app;