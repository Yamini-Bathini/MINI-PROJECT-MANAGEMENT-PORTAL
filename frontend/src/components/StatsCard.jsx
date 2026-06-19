import React, { useState, useEffect, useRef } from "react";

const iconMap = {
  total: "bi-list-task",
  pending: "bi-hourglass-split",
  progress: "bi-arrow-repeat",
  completed: "bi-check-all",
};

const colorMap = {
  total: {
    bg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    shadow: "rgba(102, 126, 234, 0.25)",
    spark: "#667eea",
  },
  pending: {
    bg: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
    shadow: "rgba(253, 160, 133, 0.25)",
    spark: "#fda085",
  },
  progress: {
    bg: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    shadow: "rgba(79, 172, 254, 0.25)",
    spark: "#4facfe",
  },
  completed: {
    bg: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    shadow: "rgba(67, 233, 123, 0.25)",
    spark: "#43e97b",
  },
};

const sparklineData = {
  total: [65, 72, 68, 80, 75, 82, 78],
  pending: [20, 18, 22, 16, 19, 15, 18],
  progress: [15, 18, 14, 20, 22, 18, 16],
  completed: [30, 36, 32, 44, 34, 49, 44],
};

const trendData = {
  total: { value: 12, up: true },
  pending: { value: 8, up: false },
  progress: { value: 6, up: true },
  completed: { value: 18, up: true },
};

const AnimatedCounter = ({ value }) => {
  const [displayed, setDisplayed] = useState(0);
  const frameRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (value === null || value === undefined) return;
    const duration = 800;
    const startValue = 0;

    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.floor(startValue + (value - startValue) * eased));

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      }
    };

    startTimeRef.current = null;
    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [value]);

  const digits = displayed.toString().split("");

  return (
    <p className="stat-saas-value">
      {digits.map((d, i) => (
        <span key={i} className="counter-digit" style={{ animationDelay: `${i * 0.03}s` }}>
          {d}
        </span>
      ))}
    </p>
  );
};

const StatsCard = ({ type, label, value, index = 0 }) => {
  const icon = iconMap[type] || "bi-list-task";
  const colors = colorMap[type] || colorMap.total;
  const spark = sparklineData[type] || sparklineData.total;
  const trend = trendData[type] || trendData.total;
  const maxSpark = Math.max(...spark, 1);

  return (
    <div
      className="stat-saas-card"
      style={{ "--stat-shadow": colors.shadow, "--stat-index": index }}

    >
      <div className="stat-saas-body">
        <div className="stat-saas-left">
          <p className="stat-saas-label">{label}</p>
          <AnimatedCounter value={value ?? 0} />
          <div className={`stat-saas-trend ${trend.up ? "trend-up" : "trend-down"}`}>
            <i className={`bi bi-arrow-${trend.up ? "up" : "down"}`}></i>
            <span>{trend.value}% this week</span>
          </div>
          {/* Sparkline */}
          <div className="sparkline-wrapper">
            {spark.map((h, i) => (
              <div
                key={i}
                className="sparkline-bar"
                style={{
                  height: `${(h / maxSpark) * 24}px`,
                  background: colors.spark,
                  opacity: 0.6 + (h / maxSpark) * 0.4,
                  animationDelay: `${i * 0.05}s`,
                }}
              />
            ))}
          </div>
        </div>
        <div className="stat-saas-icon" style={{ background: colors.bg }}>
          <i className={`bi ${icon}`}></i>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
