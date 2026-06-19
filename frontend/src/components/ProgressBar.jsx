import React from "react";

const ProgressBar = ({ completed, total }) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const getColor = () => {
    if (percentage === 0) return "#6c757d";
    if (percentage < 25) return "#dc3545";
    if (percentage < 50) return "#fda085";
    if (percentage < 75) return "#ffc107";
    if (percentage < 100) return "#4facfe";
    return "#43e97b";
  };

  return (
    <div className="progress-card mb-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className="progress-label">
          <i className="bi bi-graph-up-arrow me-1"></i> Overall Progress
        </span>
        <span className="progress-percentage">{percentage}%</span>
      </div>
      <div className="progress" style={{ height: "12px", borderRadius: "6px" }}>
        <div
          className="progress-bar progress-bar-striped progress-bar-animated"
          role="progressbar"
          style={{
            width: `${percentage}%`,
            backgroundColor: getColor(),
            transition: "width 0.8s ease",
          }}
          aria-valuenow={percentage}
          aria-valuemin="0"
          aria-valuemax="100"
        ></div>
      </div>
      <div className="d-flex justify-content-between mt-1">
        <small className="text-muted">{completed} completed</small>
        <small className="text-muted">{total} total</small>
      </div>
    </div>
  );
};

export default ProgressBar;
