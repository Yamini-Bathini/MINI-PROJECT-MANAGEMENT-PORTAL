const express = require("express");
const router = express.Router();
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getStats,
} = require("../controllers/taskController");
const { verifyToken, authorize } = require("../middleware/authMiddleware");

// Stats route must be defined BEFORE the :id route
router.get("/stats", verifyToken, getStats);

// GET /api/tasks - Get all tasks (authenticated users)
router.get("/", verifyToken, getTasks);

// GET /api/tasks/:id - Get single task (authenticated users)
router.get("/:id", verifyToken, getTask);

// POST /api/tasks - Create a new task (admin & manager only)
router.post("/", verifyToken, authorize("admin", "manager"), createTask);

// PUT /api/tasks/:id - Update task (admin & manager only)
router.put("/:id", verifyToken, authorize("admin", "manager"), updateTask);

// DELETE /api/tasks/:id - Delete a task (admin only)
router.delete("/:id", verifyToken, authorize("admin"), deleteTask);

module.exports = router;
