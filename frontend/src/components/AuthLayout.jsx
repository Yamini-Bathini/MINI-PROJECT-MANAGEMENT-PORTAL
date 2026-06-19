import React, { useRef, Suspense, lazy } from "react";
import { motion } from "framer-motion";
import AuthSpotlight from "./AuthSpotlight";

// Lazy load 3D scene for performance
const AuthScene3D = lazy(() => import("./AuthScene3D"));

const AuthLayout = ({ children, title, subtitle }) => {
  const mouseRef = useRef({ x: 0, y: 0 });

  const handleMouseMoveGlobal = (e) => {
    mouseRef.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
    };
  };

  React.useEffect(() => {
    window.addEventListener("mousemove", handleMouseMoveGlobal);
    return () => window.removeEventListener("mousemove", handleMouseMoveGlobal);
  }, []);

  return (
    <div className="auth-premium">
      {/* Background layers */}
      <AuthSpotlight />

      {/* 3D Scene - only on desktop */}
      <div className="auth-3d-layer">
        <Suspense fallback={null}>
          <AuthScene3D mouse={mouseRef} />
        </Suspense>
      </div>

      {/* Content */}
      <div className="auth-premium-container">
        {/* Left Hero Section */}
        <motion.div
          className="auth-hero"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="auth-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="auth-hero-badge">
              <span className="auth-hero-badge-dot"></span>
              Task Management Platform
            </div>

            <h1 className="auth-hero-title">
              Manage Projects
              <br />
              <span className="auth-hero-gradient">with Confidence</span>
            </h1>

            <p className="auth-hero-desc">
              FlowTasks helps you organize, track, and deliver your projects with
              an intuitive interface designed for modern teams.
            </p>

            <div className="auth-hero-stats">
              <div className="auth-hero-stat">
                <span className="auth-hero-stat-value">10k+</span>
                <span className="auth-hero-stat-label">Active Users</span>
              </div>
              <div className="auth-hero-stat-divider" />
              <div className="auth-hero-stat">
                <span className="auth-hero-stat-value">50k+</span>
                <span className="auth-hero-stat-label">Tasks Completed</span>
              </div>
              <div className="auth-hero-stat-divider" />
              <div className="auth-hero-stat">
                <span className="auth-hero-stat-value">99.9%</span>
                <span className="auth-hero-stat-label">Uptime</span>
              </div>
            </div>

            {/* Dashboard preview dots */}
            <div className="auth-hero-preview">
              <div className="auth-hero-preview-bar">
                <span className="auth-hero-preview-dot" style={{ background: "#fda085" }} />
                <span className="auth-hero-preview-dot" style={{ background: "#4facfe" }} />
                <span className="auth-hero-preview-dot" style={{ background: "#43e97b" }} />
              </div>
              <div className="auth-hero-preview-lines">
                <div className="auth-hero-preview-line" style={{ width: "60%" }} />
                <div className="auth-hero-preview-line" style={{ width: "80%" }} />
                <div className="auth-hero-preview-line" style={{ width: "45%" }} />
                <div className="auth-hero-preview-line" style={{ width: "70%" }} />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Auth Card Section */}
        <motion.div
          className="auth-card-wrapper"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <div className="auth-glass-card">
            <motion.div
              className="auth-glass-header"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <div className="auth-glass-logo">
                <i className="bi bi-check2-square"></i>
              </div>
              <h2 className="auth-glass-title">{title}</h2>
              {subtitle && <p className="auth-glass-subtitle">{subtitle}</p>}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {children}
            </motion.div>
          </div>

          <motion.p
            className="auth-glass-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          >
            {title === "Welcome Back" ? (
              <>
                &copy; {new Date().getFullYear()} FlowTasks. All rights reserved.
              </>
            ) : (
              <>
                &copy; {new Date().getFullYear()} FlowTasks. All rights reserved.
              </>
            )}
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;
