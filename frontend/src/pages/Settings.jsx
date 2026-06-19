import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import Tilt3D from "../components/Tilt3D";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

const Settings = () => {
  const navigate = useNavigate();
  const { user, hasRole, getAllUsers, updateUserRole } = useAuth();
  const toast = useToast();
  const [theme, setTheme] = useState(() => localStorage.getItem("darkMode") === "true" ? "dark" : "light");
  const [saved, setSaved] = useState(false);
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);
  const isAdmin = hasRole("admin");

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme === "dark" ? "dark" : "light");
    localStorage.setItem("darkMode", theme === "dark");
    // Trigger a custom event so other components can react
    window.dispatchEvent(new CustomEvent("themeChanged", { detail: { darkMode: theme === "dark" } }));
  }, [theme]);

  // Fetch users if admin
  useEffect(() => {
    if (isAdmin) {
      const fetchUsers = async () => {
        setUsersLoading(true);
        try {
          const data = await getAllUsers();
          if (data.success) {
            setUsers(data.users);
          }
        } catch (err) {
          console.error("Failed to fetch users", err);
        } finally {
          setUsersLoading(false);
        }
      };
      fetchUsers();
    }
  }, [isAdmin, getAllUsers]);

  const handleRoleChange = async (userId, newRole) => {
    setUpdatingId(userId);
    try {
      const data = await updateUserRole(userId, newRole);
      if (data.success) {
        toast.success(data.message);
        setUsers((prev) =>
          prev.map((u) =>
            u.id === userId ? { ...u, role: newRole } : u
          )
        );
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update role");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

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
            <i className="bi bi-gear me-2"></i>Settings
          </h2>
          <p className="page-saas-subtitle">Configure your application preferences</p>
        </div>
      </motion.div>

      <div className="row g-4">
        {/* Theme Selection */}
        <motion.div className="col-md-6" variants={itemVariants}>
          <Tilt3D maxTilt={6} scale={1.01} speed={500} glare={true}>
          <div className="settings-card">
            <div className="settings-card-header">
              <i className="bi bi-palette settings-card-icon"></i>
              <div>
                <h5 className="mb-1">Theme Preference</h5>
                <p className="settings-card-desc">Choose how the application looks</p>
              </div>
            </div>
            <div className="settings-card-body">
              <div className="theme-options">
                {[
                  {
                    id: "light",
                    icon: "bi-sun-fill",
                    label: "Light Mode",
                    desc: "Clean and bright interface",
                    gradient: "linear-gradient(135deg, #f5f6fa, #e5e7eb)",
                    accent: "#667eea",
                  },
                  {
                    id: "dark",
                    icon: "bi-moon-fill",
                    label: "Dark Mode",
                    desc: "Easy on the eyes at night",
                    gradient: "linear-gradient(135deg, #1a1d29, #0f1117)",
                    accent: "#764ba2",
                  },
                ].map((option) => (
                  <button
                    key={option.id}
                    className={`theme-option ${theme === option.id ? "active" : ""}`}
                    onClick={() => handleThemeChange(option.id)}
                    style={{
                      "--option-gradient": option.gradient,
                      "--option-accent": option.accent,
                    }}
                  >
                    <div className="theme-preview">
                      <i className={`bi ${option.icon}`}></i>
                    </div>
                    <div className="theme-info">
                      <strong>{option.label}</strong>
                      <small>{option.desc}</small>
                    </div>
                    {theme === option.id && (
                      <div className="theme-check">
                        <i className="bi bi-check-circle-fill"></i>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Tilt3D>
        </motion.div>

        {/* User Preferences */}
        <motion.div className="col-md-6" variants={itemVariants}>
          <Tilt3D maxTilt={6} scale={1.01} speed={500} glare={true}>
          <div className="settings-card">
            <div className="settings-card-header">
              <i className="bi bi-person settings-card-icon"></i>
              <div>
                <h5 className="mb-1">User Preferences</h5>
                <p className="settings-card-desc">Customize your experience</p>
              </div>
            </div>
            <div className="settings-card-body">
              <div className="settings-form">
                <div className="settings-form-group">
                  <label className="settings-label">Display Name</label>
                  <input
                    type="text"
                    className="settings-input"
                    defaultValue="John Doe"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="settings-form-group">
                  <label className="settings-label">Compact View</label>
                  <div className="settings-toggle-row">
                    <span>Show more tasks per page in list view</span>
                    <label className="toggle-switch">
                      <input type="checkbox" />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tilt3D>
        </motion.div>

        {/* Admin - User Management */}
        {isAdmin && (
          <motion.div className="col-12" variants={itemVariants}>
            <Tilt3D maxTilt={6} scale={1.01} speed={500} glare={true}>
            <div className="settings-card">
              <div className="settings-card-header">
                <i className="bi bi-people settings-card-icon"></i>
                <div>
                  <h5 className="mb-1">User Management</h5>
                  <p className="settings-card-desc">Manage user roles across the application</p>
                </div>
              </div>
              <div className="settings-card-body p-0">
                {usersLoading ? (
                  <div className="text-center py-4">
                    <div className="loading-dots">
                      <span className="loading-dot"></span>
                      <span className="loading-dot"></span>
                      <span className="loading-dot"></span>
                    </div>
                  </div>
                ) : (
                  <div className="table-saas">
                    <table>
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <tr key={u.id}>
                            <td className="td-title" style={{ fontWeight: 600 }}>
                              {u.name}
                              {u.id === user?.id && (
                                <span className="badge-status badge-in-progress ms-2" style={{ fontSize: "0.65rem" }}>You</span>
                              )}
                            </td>
                            <td style={{ color: "var(--text-secondary)" }}>{u.email}</td>
                            <td>
                              <span className={`badge-status ${
                                u.role === "admin" ? "badge-completed" :
                                u.role === "manager" ? "badge-in-progress" :
                                "badge-pending"
                              }`} style={{ textTransform: "capitalize" }}>
                                {u.role}
                              </span>
                            </td>
                            <td>
                              {u.id !== user?.id && (
                                <div className="d-flex gap-2">
                                  {["employee", "manager", "admin"].filter(r => r !== u.role).map((role) => (
                                    <button
                                      key={role}
                                      className={`btn-saas-${
                                        role === "admin" ? "danger-outline" :
                                        role === "manager" ? "secondary" :
                                        "primary"
                                      }`}
                                      style={{ padding: "4px 10px", fontSize: "0.75rem" }}
                                      disabled={updatingId === u.id}
                                      onClick={() => handleRoleChange(u.id, role)}
                                    >
                                      {updatingId === u.id ? (
                                        <span className="spinner-border spinner-border-sm" style={{ width: 12, height: 12 }}></span>
                                      ) : (
                                        <>Make {role.charAt(0).toUpperCase() + role.slice(1)}</>
                                      )}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </Tilt3D>
          </motion.div>
        )}

        {/* Danger Zone */}
        <motion.div className="col-md-6" variants={itemVariants}>
          <Tilt3D maxTilt={6} scale={1.01} speed={500} glare={true}>
          <div className="settings-card settings-card-danger">
            <div className="settings-card-header">
              <i className="bi bi-exclamation-triangle settings-card-icon" style={{ background: "linear-gradient(135deg, #f093fb, #f5576c)" }}></i>
              <div>
                <h5 className="mb-1">Danger Zone</h5>
                <p className="settings-card-desc">Irreversible actions</p>
              </div>
            </div>
            <div className="settings-card-body">
              <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", marginBottom: 16 }}>
                These actions cannot be undone. Proceed with caution.
              </p>
              <div className="d-flex gap-3">
                <button className="btn-saas-danger-outline">
                  <i className="bi bi-trash me-1"></i> Clear All Tasks
                </button>
                <button className="btn-saas-danger-outline">
                  <i className="bi bi-arrow-counterclockwise me-1"></i> Reset to Defaults
                </button>
              </div>
            </div>
          </div>
          </Tilt3D>
        </motion.div>
      </div>

      {/* Saved Toast */}
      {saved && (
        <motion.div
          className="settings-saved-toast"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
        >
          <i className="bi bi-check-circle-fill me-2"></i>
          Settings saved successfully
        </motion.div>
      )}

      {/* Saved pulse */}
      {saved && (
        <motion.div
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            background: "linear-gradient(135deg, #43e97b, #38f9d7)",
            color: "white",
            padding: "12px 24px",
            borderRadius: 12,
            fontWeight: 600,
            fontSize: "0.9rem",
            boxShadow: "0 8px 32px rgba(67, 233, 123, 0.3)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
        >
          <i className="bi bi-check-circle-fill"></i>
          Theme Updated
        </motion.div>
      )}
    </motion.div>
  );
};

export default Settings;
