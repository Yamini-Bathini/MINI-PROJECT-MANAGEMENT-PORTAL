import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import taskService from "../services/taskService";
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

const AddTask = () => {
  const navigate = useNavigate();
  const toast = useToast();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
    due_date: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.trim().length < 20) {
      newErrors.description = "Minimum 20 characters required";
    }
    if (!formData.status) newErrors.status = "Status is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setSubmitting(true);
      const response = await taskService.createTask({
        title: formData.title.trim(),
        description: formData.description.trim(),
        status: formData.status,
      });

      if (response.success) {
        setSuccess(true);
        toast.success("Task created successfully! 🎉");
        setTimeout(() => navigate("/tasks"), 800);
      }
    } catch (err) {
      const responseErrors = err.response?.data?.errors;
      if (responseErrors && Array.isArray(responseErrors)) {
        const fieldErrors = {};
        responseErrors.forEach((e) => (fieldErrors[e.field] = e.message));
        setErrors(fieldErrors);
      } else {
        toast.error(err.response?.data?.message || "Failed to create task");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <motion.div
        className="page-saas"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="empty-saas" style={{ maxWidth: 500, margin: "60px auto" }}>
          <motion.div
            className="empty-saas-icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            style={{ background: "linear-gradient(135deg, #43e97b, #38f9d7)", color: "white" }}
          >
            <i className="bi bi-check-lg"></i>
          </motion.div>
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ color: "var(--text-primary)" }}
          >
            Task Created!
          </motion.h4>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Redirecting you to all tasks...
          </motion.p>
        </div>
      </motion.div>
    );
  }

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
            <i className="bi bi-plus-circle me-2"></i>Create Task
          </h2>
          <p className="page-saas-subtitle">Add a new task to your project</p>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Tilt3D maxTilt={6} scale={1.01} speed={500} glare={true}>
        <div className="form-saas-card">
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-saas-section">
            <div className="form-saas-group">
              <label className="form-saas-label" htmlFor="title">
                Task Title <span className="text-danger">*</span>
              </label>
              <input
                id="title"
                type="text"
                className={`form-saas-input ${errors.title ? "is-error" : ""}`}
                name="title"
                placeholder="e.g., Build Landing Page"
                value={formData.title}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.title && (
                <motion.p
                  className="form-saas-error"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <i className="bi bi-exclamation-circle"></i> {errors.title}
                </motion.p>
              )}
            </div>

            <div className="form-saas-group">
              <label className="form-saas-label" htmlFor="description">
                Description <span className="text-danger">*</span>
              </label>
              <textarea
                id="description"
                className={`form-saas-input form-saas-textarea ${errors.description ? "is-error" : ""}`}
                name="description"
                placeholder="Describe the task in detail (minimum 20 characters)..."
                value={formData.description}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.description && (
                <motion.p
                  className="form-saas-error"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <i className="bi bi-exclamation-circle"></i> {errors.description}
                </motion.p>
              )}
              <p className="form-saas-hint">
                {formData.description.length}/20 characters minimum
              </p>
            </div>

            <div className="form-saas-group">
              <label className="form-saas-label">Status</label>
              <div className="status-select-saas">
                {["Pending", "In Progress"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`status-chip ${formData.status === s ? "active" : ""}`}
                    onClick={() => setFormData((prev) => ({ ...prev, status: s }))}
                    disabled={submitting}
                  >
                    {s === "Pending" ? (
                      <i className="bi bi-hourglass-split"></i>
                    ) : (
                      <i className="bi bi-arrow-repeat"></i>
                    )}
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-saas-group">
              <label className="form-saas-label" htmlFor="due_date">
                <i className="bi bi-calendar-check me-1"></i> Due Date
                <span className="form-saas-hint ms-2">(optional)</span>
              </label>
              <input
                id="due_date"
                type="date"
                className="form-saas-input"
                name="due_date"
                value={formData.due_date}
                onChange={(e) => setFormData((prev) => ({ ...prev, due_date: e.target.value }))}
                disabled={submitting}
                style={{ maxWidth: 220 }}
              />
            </div>
          </div>

          <div className="form-saas-actions">
            <motion.button
              type="button"
              className="btn-saas-secondary"
              onClick={() => navigate("/tasks")}
              disabled={submitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Cancel
            </motion.button>
            <motion.button
              type="submit"
              className="btn-saas-primary"
              disabled={submitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Creating...
                </>
              ) : (
                <>
                  <i className="bi bi-plus-lg me-2"></i>Create Task
                </>
              )}
            </motion.button>
          </div>
        </form>
        </div>
        </Tilt3D>
      </motion.div>
    </motion.div>
  );
};

export default AddTask;
