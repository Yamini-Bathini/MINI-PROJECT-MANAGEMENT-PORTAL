const express = require("express");
const router = express.Router();
const { register, login, getMe, updateUserRole, getAllUsers } = require("../controllers/authController");
const { verifyToken, authorize } = require("../middleware/authMiddleware");

// POST /api/auth/register - Register a new user
router.post("/register", register);

// POST /api/auth/login - Login user
router.post("/login", login);

// GET /api/auth/me - Get current user (protected)
router.get("/me", verifyToken, getMe);

// GET /api/auth/users - Get all users (admin only)
router.get("/users", verifyToken, authorize("admin"), getAllUsers);

// PUT /api/auth/users/:id/role - Update user role (admin only)
router.put("/users/:id/role", verifyToken, authorize("admin"), updateUserRole);

module.exports = router;
