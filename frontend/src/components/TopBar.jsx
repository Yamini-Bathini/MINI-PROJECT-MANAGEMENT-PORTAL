import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const pageTitles = {
  "/": "Dashboard",
  "/add-task": "Create Task",
  "/tasks": "Tasks",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

const TopBar = ({ onToggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const menuRef = useRef(null);
  const searchRef = useRef(null);

  const currentPage = pageTitles[location.pathname] || "Dashboard";

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Cmd/Ctrl + K → focus search bar
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (searchRef.current) {
          searchRef.current.focus();
        }
      }
      // Ctrl + N → navigate to create task
      if ((e.metaKey || e.ctrlKey) && e.key === "n") {
        e.preventDefault();
        navigate("/add-task");
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

  // Close menu on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!isAuthenticated) return null;

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="sidebar-toggle-btn" onClick={onToggleSidebar}>
          <i className="bi bi-list"></i>
        </button>
        <div className="breadcrumb-nav">
          <span className="breadcrumb-item">Home</span>
          <i className="bi bi-chevron-right breadcrumb-sep"></i>
          <span className="breadcrumb-item active">{currentPage}</span>
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-search">
          <i className="bi bi-search"></i>
          <input
            ref={searchRef}
            type="text"
            placeholder="Search tasks, projects..."
            className="topbar-search-input"
          />
          <span className="search-shortcut">⌘K</span>
        </div>

        <div className="topbar-divider"></div>

        {/* User Avatar Dropdown */}
        <div className="user-menu-wrapper" ref={menuRef}>
          <div
            className="topbar-avatar"
            onClick={() => setShowUserMenu(!showUserMenu)}
            title={user?.name}
          >
            {user?.name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
          </div>

          {showUserMenu && (
            <div className="user-dropdown">
              <div className="user-dropdown-header">
                <strong>{user?.name}</strong>
                <span className="user-dropdown-role" style={{ textTransform: "capitalize" }}>{user?.role}</span>
              </div>
              <div className="user-dropdown-divider" />
              <button className="user-dropdown-item" onClick={() => { navigate("/settings"); setShowUserMenu(false); }}>
                <i className="bi bi-gear"></i> Settings
              </button>
              <button className="user-dropdown-item" onClick={handleLogout}>
                <i className="bi bi-box-arrow-left"></i> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
