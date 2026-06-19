const { pool } = require("../config/db");

// Get all tasks with optional search and status filter
const getAllTasks = async ({ search, status, sort, page, limit } = {}) => {
  let query = "SELECT * FROM tasks WHERE 1=1";
  const params = [];

  // Search by title (case-insensitive)
  if (search) {
    query += " AND title LIKE ?";
    params.push(`%${search}%`);
  }

  // Filter by status
  if (status && status !== "All") {
    query += " AND status = ?";
    params.push(status);
  }

  // Sort by created date (default: newest first)
  if (sort === "oldest") {
    query += " ORDER BY created_at ASC";
  } else {
    query += " ORDER BY created_at DESC";
  }

  // Pagination
  if (page && limit) {
    const offset = (page - 1) * limit;
    query += " LIMIT ? OFFSET ?";
    params.push(Number(limit), offset);
  }

  const [rows] = await pool.query(query, params);
  return rows;
};

// Get total count of tasks (for pagination)
const getTaskCount = async ({ search, status } = {}) => {
  let query = "SELECT COUNT(*) AS total FROM tasks WHERE 1=1";
  const params = [];

  if (search) {
    query += " AND title LIKE ?";
    params.push(`%${search}%`);
  }

  if (status && status !== "All") {
    query += " AND status = ?";
    params.push(status);
  }

  const [rows] = await pool.query(query, params);
  return rows[0].total;
};

// Get a single task by ID
const getTaskById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [id]);
  return rows[0];
};

// Create a new task
const createTask = async (title, description, status, due_date = null) => {
  const [result] = await pool.query(
    "INSERT INTO tasks (title, description, status, due_date) VALUES (?, ?, ?, ?)",
    [title, description, status, due_date]
  );
  const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [
    result.insertId,
  ]);
  return rows[0];
};

// Update task status only
const updateTaskStatus = async (id, status) => {
  const [result] = await pool.query(
    "UPDATE tasks SET status = ? WHERE id = ?",
    [status, id]
  );
  if (result.affectedRows === 0) return null;
  const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [id]);
  return rows[0];
};

// Full task update (title, description, status, due_date)
const updateTask = async (id, title, description, status, due_date = null) => {
  const [result] = await pool.query(
    "UPDATE tasks SET title = ?, description = ?, status = ?, due_date = ? WHERE id = ?",
    [title, description, status, due_date, id]
  );
  if (result.affectedRows === 0) return null;
  const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [id]);
  return rows[0];
};

// Delete a task
const deleteTask = async (id) => {
  const [result] = await pool.query("DELETE FROM tasks WHERE id = ?", [id]);
  return result.affectedRows > 0;
};

// Get dashboard statistics
const getStats = async () => {
  const [rows] = await pool.query(`
    SELECT 
      COUNT(*) AS totalTasks,
      SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END) AS pendingTasks,
      SUM(CASE WHEN status = 'In Progress' THEN 1 ELSE 0 END) AS inProgressTasks,
      SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) AS completedTasks
    FROM tasks
  `);
  return rows[0];
};

module.exports = {
  getAllTasks,
  getTaskCount,
  getTaskById,
  createTask,
  updateTaskStatus,
  updateTask,
  deleteTask,
  getStats,
};
