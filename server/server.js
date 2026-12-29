import "dotenv/config";
import dns from "node:dns";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";

import connectDB from "./config/db.js";

import contactRoutes from "./routes/contactRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

// =====================================
// DNS CONFIGURATION FOR MONGODB ATLAS
// =====================================

dns.setServers(["8.8.8.8", "8.8.4.4"]);

// =====================================
// EXPRESS APP
// =====================================

const app = express();

// =====================================
// TRUST RENDER PROXY
// =====================================

app.set("trust proxy", 1);

// =====================================
// SECURITY MIDDLEWARE
// =====================================

app.use(helmet());

// =====================================
// CORS CONFIGURATION
// =====================================

const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header
      // (health checks, server-to-server requests)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(
        new Error("Not allowed by CORS")
      );
    },

    credentials: true,

    methods: [
      "GET",
      "POST",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  })
);

// =====================================
// BODY PARSER
// =====================================

app.use(express.json({ limit: "10kb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "10kb",
  })
);

// =====================================
// COOKIE PARSER
// =====================================

app.use(cookieParser());

// =====================================
// HOME ROUTE
// =====================================

app.get("/", (req, res) => {
  res.status(200).send(
    "Portfolio Backend API is running."
  );
});

// =====================================
// HEALTH CHECK
// =====================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Portfolio API is healthy.",
    environment: process.env.NODE_ENV || "development",
  });
});

// =====================================
// CONTACT API
// =====================================

app.use("/api/contact", contactRoutes);

// =====================================
// ADMIN API
// =====================================

app.use("/api/admin", adminRoutes);

// =====================================
// 404 HANDLER
// =====================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

// =====================================
// GLOBAL ERROR HANDLER
// =====================================

app.use((error, req, res, next) => {
  console.error("Server Error:", error.message);

  if (error.message === "Not allowed by CORS") {
    return res.status(403).json({
      success: false,
      message: "Origin not allowed by CORS.",
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error.",
  });
});

// =====================================
// START SERVER
// =====================================

const startServer = async () => {
  try {
    // Check required environment variables

    if (!process.env.MONGO_URI) {
      throw new Error(
        "MONGO_URI is missing."
      );
    }

    if (!process.env.JWT_SECRET) {
      throw new Error(
        "JWT_SECRET is missing."
      );
    }

    if (!process.env.ADMIN_USERNAME) {
      throw new Error(
        "ADMIN_USERNAME is missing."
      );
    }

    if (!process.env.ADMIN_PASSWORD_HASH) {
      throw new Error(
        "ADMIN_PASSWORD_HASH is missing."
      );
    }

    // Connect MongoDB

    await connectDB();

    // Render automatically provides PORT

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, "0.0.0.0", () => {
      console.log("----------------------------------");
      console.log("Portfolio Backend Started");
      console.log(`Port: ${PORT}`);
      console.log(
        `Environment: ${process.env.NODE_ENV || "development"}`
      );
      console.log(
        `Health: http://localhost:${PORT}/api/health`
      );
      console.log("----------------------------------");
    });

  } catch (error) {
    console.error(
      "Server Startup Error:",
      error.message
    );

    process.exit(1);
  }
};

startServer();