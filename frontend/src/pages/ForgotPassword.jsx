import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import AuthLayout from "../components/AuthLayout";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Invalid email format";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    // Simulate sending reset email
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  return (
    <AuthLayout
      title="Reset Password"
      subtitle={sent ? "Check your email" : "We'll send you a reset link"}
    >
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            className="auth-premium-success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <motion.div
              className="auth-premium-success-icon"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              <i className="bi bi-check-lg"></i>
            </motion.div>
            <h3>Email Sent!</h3>
            <p>
              We've sent a password reset link to{" "}
              <strong>{email}</strong>. Please check your inbox.
            </p>
            <Link to="/login" className="auth-premium-link" style={{ marginTop: 16, display: "inline-block" }}>
              <i className="bi bi-arrow-left"></i> Back to login
            </Link>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="auth-premium-form"
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="auth-premium-field"
              animate={focusedField === "email" ? { scale: 1.02 } : { scale: 1 }}
            >
              <label className="auth-premium-label">
                <i className="bi bi-envelope"></i>
                Email Address
              </label>
              <div
                className={`auth-premium-input-wrapper ${
                  errors.email ? "has-error" : ""
                } ${focusedField === "email" ? "is-focused" : ""}`}
              >
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({});
                  }}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  disabled={loading}
                />
              </div>
              <AnimatePresence>
                {errors.email && (
                  <motion.p
                    className="auth-premium-error"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                  >
                    <i className="bi bi-exclamation-circle"></i> {errors.email}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.button
              type="submit"
              className="auth-premium-submit"
              disabled={loading}
              whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(102, 126, 234, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <span className="auth-premium-loading">
                  <span className="auth-premium-spinner"></span>
                  Sending...
                </span>
              ) : (
                <span className="auth-premium-btn-content">
                  <i className="bi bi-send"></i>
                  Send Reset Link
                </span>
              )}
            </motion.button>

            <div className="auth-premium-divider">
              <span className="auth-premium-divider-line" />
              <span className="auth-premium-divider-text">or</span>
              <span className="auth-premium-divider-line" />
            </div>

            <p className="auth-premium-footer-text">
              Remember your password?{" "}
              <Link to="/login" className="auth-premium-link">
                Sign in <i className="bi bi-arrow-right"></i>
              </Link>
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
};

export default ForgotPassword;
