import React, { useEffect } from "react";

const TaskDetailModal = ({ task, onClose, onEdit }) => {
  // Escape key to close
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDueDate = (dateString) => {
    if (!dateString) return null;
    const d = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((d - today) / (1000 * 60 * 60 * 24));
    let label = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    if (diffDays < 0) label += " ⛔ Overdue";
    else if (diffDays === 0) label += " ⏰ Today";
    else if (diffDays === 1) label += " 📅 Tomorrow";
    else if (diffDays <= 3) label += ` 📅 In ${diffDays} days`;
    return label;
  };

  const statusBadgeClass = {
    Pending: "badge-pending",
    "In Progress": "badge-in-progress",
    Completed: "badge-completed",
  };

  const badgeClass = statusBadgeClass[task?.status] || "badge-pending";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content-custom modal-lg-custom animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header-custom">
          <div className="d-flex align-items-center gap-3">
            <h5 className="mb-0">
              <i className="bi bi-info-circle me-2"></i>Task Details
            </h5>
            <span className={`badge badge-status ${badgeClass}`}>
              {task?.status}
            </span>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
        <div className="modal-body-custom">
          <div className="task-detail-section">
            <h4 className="task-detail-title">{task?.title}</h4>
            <p className="task-detail-description">{task?.description}</p>
          </div>

          <div className="row g-3 mt-2">
            <div className="col-md-6">
              <div className="detail-info-card">
                <div className="detail-label">
                  <i className="bi bi-calendar3 me-1"></i> Created
                </div>
                <div className="detail-value">
                  {formatDate(task?.created_at)}
                </div>
              </div>
            </div>
            {task?.due_date && (
            <div className="col-md-6">
              <div className="detail-info-card">
                <div className="detail-label">
                  <i className="bi bi-calendar-check me-1"></i> Due Date
                </div>
                <div className="detail-value">
                  {formatDueDate(task.due_date)}
                </div>
              </div>
            </div>
            )}
            <div className="col-md-6">
              <div className="detail-info-card">
                <div className="detail-label">
                  <i className="bi bi-tag me-1"></i> Task ID
                </div>
                <div className="detail-value">#{task?.id}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-footer-custom">
          <button className="btn btn-outline-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn btn-primary" onClick={() => { onEdit(task); onClose(); }}>
            <i className="bi bi-pencil me-1"></i> Edit Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;
