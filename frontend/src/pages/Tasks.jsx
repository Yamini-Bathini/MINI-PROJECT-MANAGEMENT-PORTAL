import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import taskService from "../services/taskService";
import TaskDetailModal from "../components/TaskDetailModal";
import TaskEditModal from "../components/TaskEditModal";
import Tilt3D from "../components/Tilt3D";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 },
};

const statusBadge = {
  Pending: "badge-pending",
  "In Progress": "badge-in-progress",
  Completed: "badge-completed",
};

const Tasks = () => {
  const { hasRole } = useAuth();
  const toast = useToast();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [viewMode, setViewMode] = useState("grid");
  const [selectedTask, setSelectedTask] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const limit = 12;

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = { search, status: filter, sort, page, limit };
      const response = await taskService.getTasks(params);
      setTasks(response.data || []);
      if (response.pagination) {
        setTotalPages(response.pagination.totalPages);
        setTotal(response.pagination.total);
      } else {
        setTotalPages(1);
        setTotal(response.count || 0);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch tasks");
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [search, filter, sort, page, toast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    setPage(1);
  }, [search, filter, sort]);

  const handleDelete = async (id) => {
    try {
      const response = await taskService.deleteTask(id);
      if (response.success) {
        setTasks((prev) => prev.filter((t) => t.id !== id));
        setTotal((prev) => prev - 1);
        toast.success("Task deleted");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete task");
    }
  };

  const handleComplete = async (id) => {
    try {
      const response = await taskService.updateTask(id, { status: "Completed" });
      if (response.success) {
        setTasks((prev) => prev.map((t) => (t.id === id ? response.data : t)));
        toast.success("Task completed!");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleEditSave = (updatedTask) => {
    setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
    setEditingTask(null);
  };

  const formatDate = (dateString) => {
    const d = new Date(dateString);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const formatDueDate = (dateString) => {
    if (!dateString) return null;
    const d = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((d - today) / (1000 * 60 * 60 * 24));
    let label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    if (diffDays < 0) label = `⛔ ${label}`;
    else if (diffDays === 0) label = `⏰ Today`;
    else if (diffDays === 1) label = `📅 Tomorrow`;
    return { label, isOverdue: diffDays < 0, isToday: diffDays === 0 };
  };

  const hasFilters = search || filter !== "All" || sort !== "newest";

  return (
    <motion.div
      className="page-saas"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="page-saas-header" variants={itemVariants}>
        <div>
          <h2 className="page-saas-title">
            <i className="bi bi-list-task me-2"></i>All Tasks
          </h2>
          <p className="page-saas-subtitle">
            {total > 0 ? `${total} task${total > 1 ? "s" : ""} found` : "Manage your project tasks"}
          </p>
        </div>
        <div className="page-saas-actions">
          <div className="view-toggle-saas">
            <button
              className={`vts-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
              title="Grid view"
            >
              <i className="bi bi-grid-3x3-gap-fill"></i>
            </button>
            <button
              className={`vts-btn ${viewMode === "table" ? "active" : ""}`}
              onClick={() => setViewMode("table")}
              title="Table view"
            >
              <i className="bi bi-table"></i>
            </button>
          </div>
          <Link to="/add-task" className="btn-saas-primary">
            <i className="bi bi-plus-lg"></i> New Task
          </Link>
        </div>
      </motion.div>

      {/* Search & Filter */}
      <motion.div className="search-filter-saas" variants={itemVariants}>
        <div className="search-saas-wrapper">
          <i className="bi bi-search search-saas-icon"></i>
          <input
            type="text"
            className="search-saas-input"
            placeholder="Search tasks by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-saas-clear" onClick={() => setSearch("")}>
              <i className="bi bi-x"></i>
            </button>
          )}
        </div>
        <div className="filter-saas-group">
          <div className="filter-saas-item">
            <i className="bi bi-funnel"></i>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
          <div className="filter-saas-item">
            <i className="bi bi-sort-down"></i>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
          {hasFilters && (
            <button
              className="btn-saas-reset"
              onClick={() => { setSearch(""); setFilter("All"); setSort("newest"); }}
            >
              <i className="bi bi-arrow-counterclockwise"></i> Reset
            </button>
          )}
        </div>
      </motion.div>

      {/* Loading */}
      {loading && (
        <div className="page-loading" style={{ minHeight: 300 }}>
          <div className="loading-dots">
            <div className="loading-dot" />
            <div className="loading-dot" />
            <div className="loading-dot" />
          </div>
        </div>
      )}

      {/* Grid View */}
      {!loading && viewMode === "grid" && tasks.length > 0 && (
        <motion.div className="task-saas-grid" variants={containerVariants}>
          <AnimatePresence>
            {tasks.map((task, idx) => (
              <motion.div
                key={task.id}
                variants={itemVariants}
                layout
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <Tilt3D maxTilt={8} scale={1.02} speed={500}>
                <div
                  className="task-saas-card"
                  onClick={() => { setSelectedTask(task); setShowDetailModal(true); }}
                  style={{ "--accent-color": task.status === "Completed" ? "#43e97b" : task.status === "In Progress" ? "#4facfe" : "#fda085" }}
                >
                  <div className="task-saas-accent"></div>
                  <div className="task-saas-content">
                    <div className="task-saas-header">
                      <h5 className="task-saas-title">{task.title}</h5>
                      <span className={`badge badge-status ${statusBadge[task.status] || "badge-pending"}`}>
                        {task.status}
                      </span>
                    </div>
                    <p className="task-saas-desc">{task.description}</p>
                    <div className="task-saas-footer">
                      <div className="task-saas-meta">
                        {task.due_date && (() => {
                          const dd = formatDueDate(task.due_date);
                          if (!dd) return null;
                          return (
                            <>
                              <i className="bi bi-calendar-check" style={{ color: dd.isOverdue && task.status !== "Completed" ? "var(--danger)" : dd.isToday ? "var(--warning)" : "var(--text-muted)" }}></i>
                              <span style={{ color: dd.isOverdue && task.status !== "Completed" ? "var(--danger)" : undefined, fontWeight: dd.isOverdue && task.status !== "Completed" ? 600 : 400 }}>
                                {dd.label}
                              </span>
                              <span className="meta-dot">·</span>
                            </>
                          );
                        })()}
                        <i className="bi bi-calendar3"></i>
                        <span>{formatDate(task.created_at)}</span>
                        <span className="meta-dot">·</span>
                        <span className="meta-id">#{task.id}</span>
                      </div>
                      <div className="task-saas-actions">
                        {task.status !== "Completed" && (
                          <button
                            className="btn-saas btn-saas-success"
                            onClick={(e) => { e.stopPropagation(); handleComplete(task.id); }}
                            title="Complete"
                          >
                            <i className="bi bi-check-lg"></i>
                          </button>
                        )}
                        <button
                          className="btn-saas btn-saas-edit"
                          onClick={(e) => { e.stopPropagation(); setEditingTask(task); }}
                          title="Edit"
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        {hasRole("admin") && (
                        <button
                          className="btn-saas btn-saas-danger"
                          onClick={(e) => { e.stopPropagation(); if (window.confirm(`Delete "${task.title}"?`)) handleDelete(task.id); }}
                          title="Delete"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                </Tilt3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Table View */}
      {!loading && viewMode === "table" && tasks.length > 0 && (
        <motion.div className="table-saas-wrapper" variants={itemVariants}>
          <div className="table-saas">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {tasks.map((task) => (
                    <motion.tr
                      key={task.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      layout
                      style={task.due_date && new Date(task.due_date) < new Date(new Date().toDateString()) && task.status !== "Completed" ? { background: "rgba(245, 87, 108, 0.03)" } : {}}
                    >
                      <td className="td-id">#{task.id}</td>
                      <td className="td-title">{task.title}</td>
                      <td>
                        <span className={`badge badge-status ${statusBadge[task.status] || "badge-pending"}`}>
                          {task.status}
                        </span>
                      </td>
                      <td className="td-date">
                        {task.due_date && (() => {
                          const dd = formatDueDate(task.due_date);
                          if (!dd) return formatDate(task.created_at);
                          return (
                            <span style={{ color: dd.isOverdue && task.status !== "Completed" ? "var(--danger)" : "var(--text-secondary)", fontWeight: dd.isOverdue && task.status !== "Completed" ? 600 : 400 }}>
                              {dd.label}
                            </span>
                          );
                        })()}
                        <br />
                        <small style={{ color: "var(--text-muted)", fontSize: "0.72rem" }}>{formatDate(task.created_at)}</small>
                      </td>
                      <td className="td-actions">
                        <button className="btn-saas btn-saas-success btn-sm" onClick={() => handleComplete(task.id)} title="Complete">
                          <i className="bi bi-check-lg"></i>
                        </button>
                        <button className="btn-saas btn-saas-edit btn-sm" onClick={() => setEditingTask(task)} title="Edit">
                          <i className="bi bi-pencil"></i>
                        </button>
                        {hasRole("admin") && (
                        <button className="btn-saas btn-saas-danger btn-sm" onClick={() => { if (window.confirm(`Delete "${task.title}"?`)) handleDelete(task.id); }} title="Delete">
                          <i className="bi bi-trash"></i>
                        </button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Empty State */}
      {!loading && tasks.length === 0 && (
        <motion.div className="empty-saas" variants={itemVariants}>
          <div className="empty-saas-icon">
            <i className="bi bi-clipboard-check"></i>
          </div>
          <h4>{hasFilters ? "No matching tasks" : "No tasks yet"}</h4>
          <p>
            {hasFilters
              ? "Try adjusting your search or filters to find what you're looking for."
              : "Ready to get started? Create your first task."}
          </p>
          <div className="d-flex gap-3 justify-content-center">
            {hasFilters && (
              <button className="btn-saas-secondary" onClick={() => { setSearch(""); setFilter("All"); setSort("newest"); }}>
                <i className="bi bi-arrow-counterclockwise"></i> Reset Filters
              </button>
            )}
            {!hasFilters && (
              <Link to="/add-task" className="btn-saas-primary">
                <i className="bi bi-plus-lg"></i> Create Task
              </Link>
            )}
          </div>
        </motion.div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <motion.div className="pagination-saas" variants={itemVariants}>
          <button
            className="btn-saas-secondary btn-sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <i className="bi bi-chevron-left"></i> Previous
          </button>
          <div className="pagination-pages">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                className={`pagination-page ${page === p ? "active" : ""}`}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            className="btn-saas-secondary btn-sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next <i className="bi bi-chevron-right"></i>
          </button>
        </motion.div>
      )}

      {/* Modals */}
      {showDetailModal && selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => { setShowDetailModal(false); setSelectedTask(null); }}
          onEdit={(task) => { setShowDetailModal(false); setEditingTask(task); }}
        />
      )}

      {editingTask && (
        <TaskEditModal
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={handleEditSave}
        />
      )}
    </motion.div>
  );
};

export default Tasks;
