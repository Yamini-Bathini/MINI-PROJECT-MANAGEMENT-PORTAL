import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import taskService from "../services/taskService";
import StatsCard from "../components/StatsCard";
import ProgressBar from "../components/ProgressBar";
import Tilt3D from "../components/Tilt3D";
import { useToast } from "../context/ToastContext";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
};

const statusBadge = {
  Pending: "badge-pending",
  "In Progress": "badge-in-progress",
  Completed: "badge-completed",
};

const Dashboard = () => {
  const toast = useToast();

  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    totalTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const [tasksRes, statsRes] = await Promise.all([
        taskService.getTasks({ limit: 10 }),
        taskService.getStats(),
      ]);
      setTasks(tasksRes.data || []);
      setStats(statsRes.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load dashboard");
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const formatDate = (dateString) => {
    const d = new Date(dateString);
    const now = new Date();
    const diff = now - d;
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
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
    return label;
  };

  const recentTasks = tasks.slice(0, 5);

  return (
    <motion.div
      className="page-saas"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div className="page-saas-header" variants={itemVariants}>
        <div>
          <h2 className="page-saas-title">
            <i className="bi bi-speedometer2 me-2"></i>Dashboard
          </h2>
          <p className="page-saas-subtitle">Your project overview at a glance</p>
        </div>
        <div className="page-saas-actions">
          <Link to="/tasks" className="btn-saas-secondary">
            <i className="bi bi-list-task me-1"></i> View All Tasks
          </Link>
          <Link to="/add-task" className="btn-saas-primary">
            <i className="bi bi-plus-lg"></i> New Task
          </Link>
        </div>
      </motion.div>

      {/* Stats Cards with 3D tilt */}
      <motion.div className="stats-saas-grid" variants={itemVariants}>
        <Tilt3D maxTilt={10} scale={1.03} speed={600}>
          <StatsCard type="total" label="Total Tasks" value={stats.totalTasks} index={0} />
        </Tilt3D>
        <Tilt3D maxTilt={10} scale={1.03} speed={600}>
          <StatsCard type="pending" label="Pending" value={stats.pendingTasks} index={1} />
        </Tilt3D>
        <Tilt3D maxTilt={10} scale={1.03} speed={600}>
          <StatsCard type="progress" label="In Progress" value={stats.inProgressTasks} index={2} />
        </Tilt3D>
        <Tilt3D maxTilt={10} scale={1.03} speed={600}>
          <StatsCard type="completed" label="Completed" value={stats.completedTasks} index={3} />
        </Tilt3D>
      </motion.div>

      {/* Progress */}
      <motion.div variants={itemVariants}>
        <ProgressBar completed={stats.completedTasks} total={stats.totalTasks} />
      </motion.div>

      {/* Content Grid */}
      <div className="row g-4">
        {/* Recent Tasks */}
        <motion.div className="col-lg-8" variants={itemVariants}>
          <Tilt3D maxTilt={6} scale={1.01} speed={500} glare={true}>
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-clock-history" style={{ color: "var(--primary)", fontSize: "1.2rem" }}></i>
                <h5 className="mb-0">Recent Tasks</h5>
              </div>
              <Link to="/tasks" className="dashboard-card-link">
                View All <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
            <div className="dashboard-card-body p-0">
              {loading ? (
                <div className="p-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="d-flex gap-3 align-items-center p-3" style={{ borderBottom: "1px solid var(--border-light)" }}>
                      <div className="skeleton" style={{ width: 36, height: 36, borderRadius: "50%" }}></div>
                      <div className="flex-grow-1">
                        <div className="skeleton" style={{ width: "60%", height: 14, marginBottom: 6 }}></div>
                        <div className="skeleton" style={{ width: "30%", height: 11 }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : recentTasks.length === 0 ? (
                <div className="text-center py-5" style={{ color: "var(--text-muted)" }}>
                  <i className="bi bi-inbox" style={{ fontSize: "2.5rem", display: "block", marginBottom: 12 }}></i>
                  <p>No tasks yet. Create your first task!</p>
                  <Link to="/add-task" className="btn-saas-primary btn-sm">
                    <i className="bi bi-plus-lg"></i> Create Task
                  </Link>
                </div>
              ) : (
                <div>
                  {recentTasks.map((task, idx) => (
                    <Link
                      key={task.id}
                      to={`/tasks?search=${task.title}`}
                      className="dashboard-task-row"
                      style={{ borderBottom: idx < recentTasks.length - 1 ? "1px solid var(--border-light)" : "none" }}
                    >
                      <div className="d-flex align-items-center gap-3 flex-grow-1 min-width-0">
                        <div
                          className="task-status-dot"
                          style={{
                            background: task.status === "Completed" ? "#43e97b" : task.status === "In Progress" ? "#4facfe" : "#fda085",
                          }}
                        />
                        <div className="flex-grow-1 min-width-0">
                          <div className="dashboard-task-title">{task.title}</div>
                          <div className="dashboard-task-meta">
                            <span className={`badge badge-status ${statusBadge[task.status] || "badge-pending"}`} style={{ fontSize: "0.65rem", padding: "2px 8px" }}>
                              {task.status}
                            </span>
                            {task.due_date && (
                              <>
                                <span className="meta-dot">·</span>
                                <span style={{ color: new Date(task.due_date) < new Date(new Date().toDateString()) && task.status !== "Completed" ? "var(--danger)" : "var(--text-muted)", fontWeight: new Date(task.due_date) < new Date(new Date().toDateString()) && task.status !== "Completed" ? 600 : 400 }}>
                                  {formatDueDate(task.due_date)}
                                </span>
                              </>
                            )}
                            <span className="meta-dot">·</span>
                            <span>{formatDate(task.created_at)}</span>
                          </div>
                        </div>
                      </div>
                      <i className="bi bi-chevron-right" style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}></i>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
          </Tilt3D>
        </motion.div>

        {/* Quick Stats */}
        <motion.div className="col-lg-4" variants={itemVariants}>
          <Tilt3D maxTilt={6} scale={1.01} speed={500} glare={true}>
          <div className="dashboard-card">
            <div className="dashboard-card-header">
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-graph-up" style={{ color: "var(--primary)", fontSize: "1.2rem" }}></i>
                <h5 className="mb-0">Quick Stats</h5>
              </div>
            </div>
            <div className="dashboard-card-body">
              {loading ? (
                <div>
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="skeleton" style={{ width: "100%", height: 40, marginBottom: 12, borderRadius: 8 }}></div>
                  ))}
                </div>
              ) : (
                <div className="quick-stats">
                  <div className="quick-stat-item">
                    <div className="quick-stat-icon" style={{ background: "rgba(102,126,234,0.12)", color: "#667eea" }}>
                      <i className="bi bi-list-task"></i>
                    </div>
                    <div>
                      <div className="quick-stat-value">{stats.totalTasks}</div>
                      <div className="quick-stat-label">Total Tasks</div>
                    </div>
                  </div>
                  <div className="quick-stat-item">
                    <div className="quick-stat-icon" style={{ background: "rgba(253,160,133,0.12)", color: "#fda085" }}>
                      <i className="bi bi-hourglass-split"></i>
                    </div>
                    <div>
                      <div className="quick-stat-value">{stats.pendingTasks}</div>
                      <div className="quick-stat-label">Pending</div>
                    </div>
                  </div>
                  <div className="quick-stat-item">
                    <div className="quick-stat-icon" style={{ background: "rgba(79,172,254,0.12)", color: "#4facfe" }}>
                      <i className="bi bi-arrow-repeat"></i>
                    </div>
                    <div>
                      <div className="quick-stat-value">{stats.inProgressTasks}</div>
                      <div className="quick-stat-label">In Progress</div>
                    </div>
                  </div>
                  <div className="quick-stat-item">
                    <div className="quick-stat-icon" style={{ background: "rgba(67,233,123,0.12)", color: "#43e97b" }}>
                      <i className="bi bi-check-all"></i>
                    </div>
                    <div>
                      <div className="quick-stat-value">{stats.completedTasks}</div>
                      <div className="quick-stat-label">Completed</div>
                    </div>
                  </div>

                  {stats.totalTasks > 0 && (
                    <div className="quick-stat-progress mt-3">
                      <div className="d-flex justify-content-between mb-1">
                        <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>Completion Rate</span>
                        <strong style={{ fontSize: "0.85rem", color: "var(--primary)" }}>
                          {Math.round((stats.completedTasks / stats.totalTasks) * 100)}%
                        </strong>
                      </div>
                      <div className="progress" style={{ height: 8, background: "var(--border-light)" }}>
                        <div
                          className="progress-bar"
                          style={{
                            width: `${(stats.completedTasks / stats.totalTasks) * 100}%`,
                            background: "linear-gradient(90deg, #667eea, #764ba2)",
                            transition: "width 1s cubic-bezier(0.34, 1.56, 0.64, 1)",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          </Tilt3D>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
