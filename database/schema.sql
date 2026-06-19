-- =============================================
-- Task Management Portal - Complete Database Schema
-- Database: task_manager
-- =============================================

CREATE DATABASE IF NOT EXISTS task_manager
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE task_manager;

-- =============================================
-- USERS TABLE
-- =============================================
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'manager', 'employee') DEFAULT 'employee',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- TASKS TABLE
-- =============================================
DROP TABLE IF EXISTS tasks;

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Pending',
  due_date DATE DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_due_date (due_date),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================
-- SAMPLE DATA
-- =============================================

-- Admin user (password: admin123)
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@taskmanager.com', '$2b$10$jtLEQ6M9rF63pTjcAnWEDeyZo8w/gzViXHkjz.mGvD29HnEgm4N9m', 'admin'),
('Manager User', 'manager@taskmanager.com', '$2b$10$jtLEQ6M9rF63pTjcAnWEDeyZo8w/gzViXHkjz.mGvD29HnEgm4N9m', 'manager'),
('Employee User', 'employee@taskmanager.com', '$2b$10$jtLEQ6M9rF63pTjcAnWEDeyZo8w/gzViXHkjz.mGvD29HnEgm4N9m', 'employee');

-- Sample tasks with due dates
INSERT INTO tasks (title, description, status, due_date) VALUES
('Build Login Page', 'Create a responsive login page with email and password fields for user authentication.', 'Pending', DATE_ADD(CURDATE(), INTERVAL 7 DAY)),
('Design Dashboard Layout', 'Design the main dashboard layout with statistics cards, task list, and navigation sidebar.', 'In Progress', DATE_ADD(CURDATE(), INTERVAL 3 DAY)),
('Implement Search Feature', 'Add search functionality to filter tasks by title with case-insensitive matching.', 'Pending', DATE_ADD(CURDATE(), INTERVAL 14 DAY)),
('Setup Database Schema', 'Design and implement the MySQL database schema with proper indexes and relationships.', 'Completed', DATE_SUB(CURDATE(), INTERVAL 2 DAY)),
('Create API Endpoints', 'Build RESTful API endpoints for CRUD operations on tasks with proper validation.', 'Completed', DATE_SUB(CURDATE(), INTERVAL 5 DAY)),
('Add Dark Mode Toggle', 'Implement dark mode toggle with localStorage persistence for user preference.', 'In Progress', DATE_ADD(CURDATE(), INTERVAL 7 DAY)),
('Write Unit Tests', 'Write comprehensive unit tests for both backend APIs and frontend components.', 'Pending', DATE_ADD(CURDATE(), INTERVAL 10 DAY)),
('Deploy to Production', 'Configure and deploy the application to a production server with proper environment variables.', 'Pending', DATE_ADD(CURDATE(), INTERVAL 21 DAY));
