import axios from "axios";

const API_URL = "/api/tasks";

// Get all tasks with optional search, filter, sort, and pagination
const getTasks = async (params = {}) => {
  const queryParams = new URLSearchParams();

  if (params.search) queryParams.append("search", params.search);
  if (params.status && params.status !== "All")
    queryParams.append("status", params.status);
  if (params.sort) queryParams.append("sort", params.sort);
  if (params.page) queryParams.append("page", params.page);
  if (params.limit) queryParams.append("limit", params.limit);

  const query = queryParams.toString();
  const url = query ? `${API_URL}?${query}` : API_URL;
  const response = await axios.get(url);
  return response.data;
};

// Get a single task by ID
const getTask = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// Create a new task
const createTask = async (taskData) => {
  const response = await axios.post(API_URL, taskData);
  return response.data;
};

// Update task status or full task
const updateTask = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};

// Delete a task
const deleteTask = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

// Get dashboard statistics
const getStats = async () => {
  const response = await axios.get(`${API_URL}/stats`);
  return response.data;
};

export default {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getStats,
};
