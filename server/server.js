const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./db/config"); // Connected via db/config.js
const {
  loggerMiddleware,
  errorHandler,
} = require("./middleware/loggerMiddleware");

// Load env variables
dotenv.config();

// Routes imports
const adminRoutes = require("./routes/adminRoutes");
const ownerRoutes = require("./routes/ownerRoutes");
const userRoutes = require("./routes/userRoutes");

const requiredEnvVars = [
  "MONGO_URI",
  "JWT_SECRET",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
];
const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]);

if (missingEnvVars.length > 0) {
  console.error(`Missing required env vars: ${missingEnvVars.join(", ")}`);
  process.exit(1);
}

const app = express();

// CORS Configuration - Allow specific origins in production
const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",")
      .map((origin) => origin.trim())
      .filter(Boolean)
  : ["http://localhost:5173"];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  optionsSuccessStatus: 200,
};

// Middlewares
app.use(cors(corsOptions)); // Enable CORS with proper configuration
app.use(loggerMiddleware); // Request logging
app.use(express.json({ limit: "10mb" })); // Body parser for JSON data with size limit
app.use(express.urlencoded({ limit: "10mb", extended: true })); // URL encoded data

// Register Routes
// Sabhi API endpoints yahan mount kiye gaye hain
app.use("/api/admin", adminRoutes);
app.use("/api/owner", ownerRoutes);
app.use("/api/users", userRoutes);

// Root route for testing
app.get("/", (req, res) => {
  res.send("House Rent API is running smoothly...");
});

// Health check endpoint for deployment monitoring
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handling middleware - MUST be at the end
app.use(errorHandler);

// Port configuration
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
