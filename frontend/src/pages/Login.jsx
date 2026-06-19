import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import AuthLayout from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const inputVariants = {
  focus: { scale: 1.02, transition: { type: "spring", stiffness: 300, damping: 15 } },
  blur: { scale: 1 },
};

const errorVariants = {
  hidden: { opacity: 0, x: -10, height: 0 },
  visible: { opacity: 1, x: 0, height: "auto" },
};

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const toast = useToast();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.email.trim()) errs.email = "Email is required";
    if (!formData.password) errs.password = "Password is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await login(formData.email.trim(), formData.password);
      if (res.success) {
        toast.success(`Welcome back, ${res.user.name}!`);
        navigate("/");
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Login failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to your FlowTasks account">
      <form onSubmit={handleSubmit} className="auth-premium-form" noValidate>
        {/* Email Field */}
        <motion.div
          className="auth-premium-field"
          animate={focusedField === "email" ? "focus" : "blur"}
          variants={inputVariants}
        >
          <label className="auth-premium-label">
            <i className="bi bi-envelope"></i>
            Email Address
          </label>
          <div className={`auth-premium-input-wrapper ${errors.email ? "has-error" : ""} ${focusedField === "email" ? "is-focused" : ""}`}>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              disabled={loading}
            />
            {formData.email && !errors.email && (
              <span className="auth-premium-input-check"><i className="bi bi-check-lg"></i></span>
            )}
          </div>
          <AnimatePresence>
            {errors.email && (
              <motion.p
                className="auth-premium-error"
                variants={errorVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <i className="bi bi-exclamation-circle"></i> {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Password Field */}
        <motion.div
          className="auth-premium-field"
          animate={focusedField === "password" ? "focus" : "blur"}
          variants={inputVariants}
        >
          <div className="auth-premium-label-row">
            <label className="auth-premium-label">
              <i className="bi bi-lock"></i>
              Password
            </label>
            <Link to="/forgot-password" className="auth-premium-forgot">
              Forgot password?
            </Link>
          </div>
          <div className={`auth-premium-input-wrapper ${errors.password ? "has-error" : ""} ${focusedField === "password" ? "is-focused" : ""}`}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
              disabled={loading}
            />
            <button
              type="button"
              className="auth-premium-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex={-1}
            >
              <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
            </button>
          </div>
          <AnimatePresence>
            {errors.password && (
              <motion.p
                className="auth-premium-error"
                variants={errorVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <i className="bi bi-exclamation-circle"></i> {errors.password}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          className="auth-premium-submit"
          disabled={loading}
          whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(102, 126, 234, 0.4)" }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? (
            <motion.span
              className="auth-premium-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className="auth-premium-spinner"></span>
              Signing in...
            </motion.span>
          ) : (
            <span className="auth-premium-btn-content">
              <i className="bi bi-box-arrow-in-right"></i>
              Sign In
            </span>
          )}
        </motion.button>

        {/* Divider */}
        <div className="auth-premium-divider">
          <span className="auth-premium-divider-line" />
          <span className="auth-premium-divider-text">or</span>
          <span className="auth-premium-divider-line" />
        </div>

        {/* Footer */}
        <p className="auth-premium-footer-text">
          Don't have an account?{" "}
          <Link to="/register" className="auth-premium-link">
            Create one <i className="bi bi-arrow-right"></i>
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
