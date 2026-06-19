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

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const toast = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const getPasswordStrength = (pass) => {
    let score = 0;
    if (pass.length >= 6) score += 25;
    if (pass.length >= 10) score += 25;
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score += 25;
    if (/\d/.test(pass) && /[^A-Za-z0-9]/.test(pass)) score += 25;
    return score;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthLabel =
    passwordStrength === 0
      ? ""
      : passwordStrength <= 25
      ? "Weak"
      : passwordStrength <= 50
      ? "Fair"
      : passwordStrength <= 75
      ? "Good"
      : "Strong";
  const strengthColor =
    passwordStrength <= 25
      ? "#f5576c"
      : passwordStrength <= 50
      ? "#fda085"
      : passwordStrength <= 75
      ? "#4facfe"
      : "#43e97b";

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errs.email = "Invalid email format";
    if (!formData.password) errs.password = "Password is required";
    else if (formData.password.length < 6) errs.password = "Minimum 6 characters";
    if (formData.password !== formData.confirmPassword)
      errs.confirmPassword = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await register(
        formData.name.trim(),
        formData.email.trim(),
        formData.password
      );
      if (res.success) {
        toast.success("Account created! Welcome aboard 🎉");
        navigate("/");
      }
    } catch (err) {
      const responseErrors = err.response?.data?.errors;
      if (responseErrors && Array.isArray(responseErrors)) {
        const fieldErrors = {};
        responseErrors.forEach((e) => (fieldErrors[e.field] = e.message));
        setErrors(fieldErrors);
      } else {
        toast.error(err.response?.data?.message || "Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join FlowTasks and manage your projects"
    >
      <form onSubmit={handleSubmit} className="auth-premium-form" noValidate>
        {/* Name Field */}
        <motion.div
          className="auth-premium-field"
          animate={focusedField === "name" ? "focus" : "blur"}
          variants={inputVariants}
        >
          <label className="auth-premium-label">
            <i className="bi bi-person"></i>
            Full Name
          </label>
          <div
            className={`auth-premium-input-wrapper ${
              errors.name ? "has-error" : ""
            } ${focusedField === "name" ? "is-focused" : ""}`}
          >
            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              onFocus={() => setFocusedField("name")}
              onBlur={() => setFocusedField(null)}
              disabled={loading}
            />
            {formData.name && !errors.name && (
              <span className="auth-premium-input-check">
                <i className="bi bi-check-lg"></i>
              </span>
            )}
          </div>
          <AnimatePresence>
            {errors.name && (
              <motion.p
                className="auth-premium-error"
                variants={errorVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <i className="bi bi-exclamation-circle"></i> {errors.name}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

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
              value={formData.email}
              onChange={handleChange}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              disabled={loading}
            />
            {formData.email && !errors.email && (
              <span className="auth-premium-input-check">
                <i className="bi bi-check-lg"></i>
              </span>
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
          <label className="auth-premium-label">
            <i className="bi bi-lock"></i>
            Password
          </label>
          <div
            className={`auth-premium-input-wrapper ${
              errors.password ? "has-error" : ""
            } ${focusedField === "password" ? "is-focused" : ""}`}
          >
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="new-password"
              placeholder="Min. 6 characters"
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

          {/* Password Strength */}
          {formData.password && (
            <motion.div
              className="auth-premium-strength"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="auth-premium-strength-bar">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className="auth-premium-strength-step"
                    style={{
                      background:
                        passwordStrength >= step * 25
                          ? strengthColor
                          : "rgba(255,255,255,0.1)",
                    }}
                  />
                ))}
              </div>
              <span className="auth-premium-strength-label" style={{ color: strengthColor }}>
                {strengthLabel}
              </span>
            </motion.div>
          )}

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

        {/* Confirm Password Field */}
        <motion.div
          className="auth-premium-field"
          animate={focusedField === "confirmPassword" ? "focus" : "blur"}
          variants={inputVariants}
        >
          <label className="auth-premium-label">
            <i className="bi bi-shield-lock"></i>
            Confirm Password
          </label>
          <div
            className={`auth-premium-input-wrapper ${
              errors.confirmPassword ? "has-error" : ""
            } ${focusedField === "confirmPassword" ? "is-focused" : ""}`}
          >
            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Repeat your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onFocus={() => setFocusedField("confirmPassword")}
              onBlur={() => setFocusedField(null)}
              disabled={loading}
            />
            <button
              type="button"
              className="auth-premium-password-toggle"
              onClick={() => setShowConfirm(!showConfirm)}
              tabIndex={-1}
            >
              <i className={`bi ${showConfirm ? "bi-eye-slash" : "bi-eye"}`}></i>
            </button>
          </div>
          <AnimatePresence>
            {errors.confirmPassword && (
              <motion.p
                className="auth-premium-error"
                variants={errorVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <i className="bi bi-exclamation-circle"></i> {errors.confirmPassword}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          className="auth-premium-submit"
          disabled={loading}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 8px 30px rgba(102, 126, 234, 0.4)",
          }}
          whileTap={{ scale: 0.98 }}
        >
          {loading ? (
            <motion.span
              className="auth-premium-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <span className="auth-premium-spinner"></span>
              Creating account...
            </motion.span>
          ) : (
            <span className="auth-premium-btn-content">
              <i className="bi bi-person-plus"></i>
              Create Account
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
          Already have an account?{" "}
          <Link to="/login" className="auth-premium-link">
            Sign in <i className="bi bi-arrow-right"></i>
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;
