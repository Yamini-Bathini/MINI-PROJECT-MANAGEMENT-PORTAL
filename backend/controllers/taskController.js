const taskModel = require("../models/taskModel");

// @desc    Get all tasks with optional search, filtering, sorting, pagination
// @route   GET /api/tasks
// @access  Public
const getTasks = async (req, res, next) => {
  try {
    const { search, status, sort, page, limit } = req.query;

    // If page and limit are provided, fetch paginated results
    if (page && limit) {
      const tasks = await taskModel.getAllTasks({
        search,
        status,
        sort,
        page: Number(page),
        limit: Number(limit),
      });
      const total = await taskModel.getTaskCount({ search, status });

      return res.status(200).json({
        success: true,
        data: tasks,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          totalPages: Math.ceil(total / Number(limit)),
        },
      });
    }

    const tasks = await taskModel.getAllTasks({ search, status, sort });
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single task by ID
// @route   GET /api/tasks/:id
// @access  Public
const getTask = async (req, res, next) => {
  try {
    const task = await taskModel.getTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Public
const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    // Validation
    const errors = [];

    if (!title || !title.trim()) {
      errors.push({ field: "title", message: "Title is required" });
    }

    if (!description || !description.trim()) {
      errors.push({
        field: "description",
        message: "Description is required",
      });
    } else if (description.trim().length < 20) {
      errors.push({
        field: "description",
        message: "Description must be at least 20 characters",
      });
    }

    if (!status || !status.trim()) {
      errors.push({ field: "status", message: "Status is required" });
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
    }

    const due_date = req.body.due_date || null;

    const task = await taskModel.createTask(
      title.trim(),
      description.trim(),
      status.trim(),
      due_date
    );

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update task (status only, or full update with title/description/status)
// @route   PUT /api/tasks/:id
// @access  Public
const updateTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const { id } = req.params;

    // If only status is provided (existing behavior)
    if (title === undefined && description === undefined && status) {
      const validStatuses = ["Pending", "In Progress", "Completed"];
      if (!validStatuses.includes(status.trim())) {
        return res.status(400).json({
          success: false,
          message: `Invalid status. Must be one of: ${validStatuses.join(", ")}`,
        });
      }

      const task = await taskModel.updateTaskStatus(id, status.trim());
      if (!task) {
        return res.status(404).json({ success: false, message: "Task not found" });
      }
      return res.status(200).json({ success: true, message: "Task updated successfully", data: task });
    }

    // Full task update
    const errors = [];
    if (!title || !title.trim()) errors.push({ field: "title", message: "Title is required" });
    if (!description || !description.trim()) {
      errors.push({ field: "description", message: "Description is required" });
    } else if (description.trim().length < 20) {
      errors.push({ field: "description", message: "Description must be at least 20 characters" });
    }
    if (!status || !status.trim()) errors.push({ field: "status", message: "Status is required" });

    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: "Validation failed", errors });
    }

    const due_date = req.body.due_date || null;

    const task = await taskModel.updateTask(
      id, title.trim(), description.trim(), status.trim(), due_date
    );

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.status(200).json({ success: true, message: "Task updated successfully", data: task });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Public
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await taskModel.deleteTask(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/tasks/stats
// @access  Public
const getStats = async (req, res, next) => {
  try {
    const stats = await taskModel.getStats();
    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getStats,
};
