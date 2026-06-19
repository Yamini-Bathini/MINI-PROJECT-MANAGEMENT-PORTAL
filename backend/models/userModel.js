const { pool } = require("../config/db");

// Find user by email
const findByEmail = async (email) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

// Find user by ID
const findById = async (id) => {
  const [rows] = await pool.query(
    "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
};

// Create a new user
const create = async (name, email, hashedPassword, role = "employee") => {
  const [result] = await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, hashedPassword, role]
  );
  const [rows] = await pool.query(
    "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
    [result.insertId]
  );
  return rows[0];
};

// Get all users (admin only)
const getAll = async () => {
  const [rows] = await pool.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC"
  );
  return rows;
};

// Update user role (admin only)
const updateRole = async (id, role) => {
  await pool.query("UPDATE users SET role = ? WHERE id = ?", [role, id]);
  const [rows] = await pool.query(
    "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
};

module.exports = { findByEmail, findById, create, getAll, updateRole };
