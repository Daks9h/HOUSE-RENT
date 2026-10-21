// Logging Middleware for better debugging and monitoring
const loggerMiddleware = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    const statusColor = res.statusCode >= 400 ? "red" : "green";

    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.path} - Status: ${res.statusCode} - Duration: ${duration}ms`,
    );
  });

  next();
};

// Error handling middleware - Use at the END of all routes
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  console.error(`[ERROR] ${new Date().toISOString()}:`, err.message);

  // Don't expose detailed error messages in production
  const message =
    process.env.NODE_ENV === "production" ? "An error occurred" : err.message;

  res.status(statusCode).json({
    message,
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
};

module.exports = { loggerMiddleware, errorHandler };
