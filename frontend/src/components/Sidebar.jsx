import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const getNavItems = (role) => {
  const items = [
    { path: "/", icon: "bi-speedometer2", label: "Dashboard", roles: ["admin", "manager", "employee"] },
    { path: "/tasks", icon: "bi-list-task", label: "Tasks", roles: ["admin", "manager", "employee"] },
    { path: "/add-task", icon: "bi-plus-square", label: "New Task", roles: ["admin", "manager"] },
    { path: "/analytics", icon: "bi-graph-up", label: "Analytics", roles: ["admin", "manager"] },
    { path: "/settings", icon: "bi-gear", label: "Settings", roles: ["admin", "manager", "employee"] },
  ];
  return items.filter((item) => item.roles.includes(role));
};

const Sidebar = ({ collapsed, onToggle }) => {
  const { user, logout, hasRole } = useAuth();
  const [localCollapsed, setLocalCollapsed] = useState(collapsed);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const isCollapsed = collapsed !== undefined ? collapsed : localCollapsed;
  const handleToggle = onToggle || (() => setLocalCollapsed(!localCollapsed));

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.setAttribute("data-bs-theme", newMode ? "dark" : "light");
    localStorage.setItem("darkMode", newMode);
    window.dispatchEvent(new CustomEvent("themeChanged", { detail: { darkMode: newMode } }));
  };

  const navItems = getNavItems(user?.role || "employee");

  return (
    <>
      {!isCollapsed && (
        <div className="sidebar-overlay" onClick={handleToggle} />
      )}

      <aside className="sidebar">
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="logo-icon">
            <i className="bi bi-check2-square"></i>
          </div>
          {!isCollapsed && (
            <>
              <span className="logo-text">FlowTasks</span>
              <button className="sidebar-collapse-btn ms-auto" onClick={handleToggle}>
                <i className="bi bi-chevron-left"></i>
              </button>
            </>
          )}
          {isCollapsed && (
            <button className="sidebar-expand-btn" onClick={handleToggle}>
              <i className="bi bi-chevron-right"></i>
            </button>
          )}
        </div>

        {/* Nav Items */}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
              onClick={() => { if (window.innerWidth <= 768) handleToggle(); }}
              title={isCollapsed ? item.label : undefined}
            >
              <i className={`bi ${item.icon}`}></i>
              {!isCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="sidebar-bottom">
          <button
            className="sidebar-link theme-btn"
            onClick={toggleDarkMode}
            title={isCollapsed ? (darkMode ? "Light Mode" : "Dark Mode") : undefined}
          >
            {darkMode ? (
              <i className="bi bi-sun-fill"></i>
            ) : (
              <i className="bi bi-moon-fill"></i>
            )}
            {!isCollapsed && <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>}
          </button>

          {!isCollapsed && user && (
            <div className="sidebar-user">
              <div className="user-avatar">
                {user.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
              </div>
              <div className="user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-role" style={{ textTransform: "capitalize" }}>{user.role}</span>
              </div>
            </div>
          )}

          {!isCollapsed && (
            <button className="sidebar-link theme-btn" onClick={logout} style={{ opacity: 0.6 }}>
              <i className="bi bi-box-arrow-left"></i>
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
