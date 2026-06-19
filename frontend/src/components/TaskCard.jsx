import React, { useState } from "react";
import TaskEditModal from "./TaskEditModal";
import { useToast } from "../context/ToastContext";

const statusConfig = {
  Pending: {
    badgeClass: "badge-pending",
    accentColor: "#fda085",
    borderColor: "#fda08544",
  },
  "In Progress": {
    badgeClass: "badge-in-progress",
    accentColor: "#4facfe",
    borderColor: "#4facfe44",
  },
  Completed: {
    badgeClass: "badge-completed",
    accentColor: "#43e97b",
    borderColor: "#43e97b44",
  },
};

const TaskCard = ({ task, onComplete, onDelete, onEdit, onDetail, compact }) => {
  const toast = useToast();
  const [showEditModal, setShowEditModal] = useState(false);
  const cfg = statusConfig[task.status] || statusConfig.Pending;

  const formatDate = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const handleCompleteClick = (e) => {
    e.stopPropagation();
    onComplete(task.id);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (window.confirm(`Delete "${task.title}"?`)) {
      onDelete(task.id);
      toast.success("Task deleted");
    }
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    setShowEditModal(true);
  };

  const handleCardClick = () => {
    if (!compact && onDetail) onDetail(task);
  };

  return (
    <>
      <div
        className={`task-saas-card ${compact ? "task-saas-compact" : ""}`}
        onClick={handleCardClick}
        style={{ "--accent-color": cfg.accentColor, "--accent-border": cfg.borderColor }}
      >
        <div className="task-saas-accent"></div>
        <div className="task-saas-content">
          <div className="task-saas-header">
            <h5 className="task-saas-title">{task.title}</h5>
            <span className={`badge badge-status ${cfg.badgeClass}`}>
              {task.status}
            </span>
          </div>
          <p className={`task-saas-desc ${compact ? "task-saas-desc-compact" : ""}`}>
            {task.description}
          </p>
          <div className="task-saas-footer">
            <div className="task-saas-meta">
              <i className="bi bi-calendar3"></i>
              <span>{formatDate(task.created_at)}</span>
              <span className="meta-dot">·</span>
              <span className="meta-id">#{task.id}</span>
            </div>
            <div className="task-saas-actions">
              {task.status !== "Completed" && (
                <button
                  className="btn-saas btn-saas-success"
                  onClick={handleCompleteClick}
                  title="Complete task"
                >
                  <i className="bi bi-check-lg"></i>
                </button>
              )}
              <button
                className="btn-saas btn-saas-edit"
                onClick={handleEditClick}
                title="Edit task"
              >
                <i className="bi bi-pencil"></i>
              </button>
              <button
                className="btn-saas btn-saas-danger"
                onClick={handleDeleteClick}
                title="Delete task"
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {showEditModal && (
        <TaskEditModal
          task={task}
          onClose={() => setShowEditModal(false)}
          onSave={(updatedTask) => {
            if (onEdit) onEdit(updatedTask);
            setShowEditModal(false);
          }}
        />
      )}
    </>
  );
};

export default TaskCard;
