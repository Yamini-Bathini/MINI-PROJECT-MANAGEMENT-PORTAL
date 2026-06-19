import React, { useState, useEffect } from "react";
import { useToast } from "../context/ToastContext";
import taskService from "../services/taskService";

const TaskEditModal = ({ task, onClose, onSave }) => {
  const toast = useToast();
  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description,
    status: task.status,
    due_date: task.due_date ? task.due_date.split("T")[0] : "",
  });

  // Escape key to close
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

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
      newErrors.description = "Description must be at least 20 characters";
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
      const response = await taskService.updateTask(task.id, {
        title: formData.title.trim(),
        description: formData.description.trim(),
        status: formData.status,
      });
      if (response.success) {
        toast.success("Task updated successfully!");
        onSave(response.data);
        onClose();
      }
    } catch (err) {
      const serverErrors = err.response?.data?.errors;
      if (serverErrors && Array.isArray(serverErrors)) {
        const fieldErrors = {};
        serverErrors.forEach((e) => (fieldErrors[e.field] = e.message));
        setErrors(fieldErrors);
      } else {
        toast.error(err.response?.data?.message || "Failed to update task");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content-custom animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header-custom">
          <h5 className="mb-0">
            <i className="bi bi-pencil-square me-2"></i>Edit Task
          </h5>
          <button className="modal-close-btn" onClick={onClose}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body-custom">
            <div className="mb-3">
              <label className="form-label">
                Task Title <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className={`form-control ${errors.title ? "is-invalid" : ""}`}
                name="title"
                value={formData.title}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.title && (
                <div className="validation-error">
                  <i className="bi bi-exclamation-circle"></i>
                  {errors.title}
                </div>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">
                Description <span className="text-danger">*</span>
              </label>
              <textarea
                className={`form-control ${errors.description ? "is-invalid" : ""}`}
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.description && (
                <div className="validation-error">
                  <i className="bi bi-exclamation-circle"></i>
                  {errors.description}
                </div>
              )}
              <small className="text-muted">
                {formData.description.length}/20 characters minimum
              </small>
            </div>              <div className="mb-3">
              <label className="form-label">Status</label>
              <select
                className="form-select"
                name="status"
                value={formData.status}
                onChange={handleChange}
                disabled={submitting}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">
                <i className="bi bi-calendar-check me-1"></i> Due Date
              </label>
              <input
                type="date"
                className={`form-control ${errors.due_date ? "is-invalid" : ""}`}
                name="due_date"
                value={formData.due_date}
                onChange={handleChange}
                disabled={submitting}
              />
            </div>
          </div>
          <div className="modal-footer-custom">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Saving...
                </>
              ) : (
                <>
                  <i className="bi bi-check-lg me-1"></i> Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskEditModal;
