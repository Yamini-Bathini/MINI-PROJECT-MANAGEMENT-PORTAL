// Centralized error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err.message);

  // MySQL errors
  if (err.code === "ER_DUP_ENTRY") {
    return res.status(409).json({
      success: false,
      message: "Duplicate entry found",
    });
  }

  if (err.code === "ER_NO_DEFAULT_FOR_FIELD") {
    return res.status(400).json({
      success: false,
      message: "Missing required field",
    });
  }

  // Generic server error
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};

// 404 handler for unknown routes
const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
};

module.exports = { errorHandler, notFoundHandler };
