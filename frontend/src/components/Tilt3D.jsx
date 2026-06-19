import React, { useRef, useCallback } from "react";

const Tilt3D = ({
  children,
  maxTilt = 8,
  scale = 1.02,
  speed = 400,
  glare = false,
  className = "",
  style = {},
  ...props
}) => {
  const ref = useRef(null);
  const frameRef = useRef(null);
  const isHovering = useRef(false);

  const handleMouseMove = useCallback(
    (e) => {
      if (!ref.current) return;
      isHovering.current = true;

      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      const rotateX = (-mouseY / (rect.height / 2)) * maxTilt;
      const rotateY = (mouseX / (rect.width / 2)) * maxTilt;

      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
          ref.current.style.transition = "none";

          if (glare) {
            const glareX = (mouseX / rect.width) * 100;
            const glareY = (mouseY / rect.height) * 100;
            ref.current.style.setProperty("--glare-x", `${glareX}%`);
            ref.current.style.setProperty("--glare-y", `${glareY}%`);
            ref.current.style.setProperty("--glare-opacity", "0.15");
          }
        }
      });
    },
    [maxTilt, scale, glare]
  );

  const handleMouseLeave = useCallback(() => {
    isHovering.current = false;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    if (ref.current) {
      ref.current.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      ref.current.style.transition = `transform ${speed}ms cubic-bezier(0.34, 1.56, 0.64, 1)`;
      if (glare) {
        ref.current.style.setProperty("--glare-opacity", "0");
      }
      setTimeout(() => {
        if (ref.current && !isHovering.current) {
          ref.current.style.transition = "";
        }
      }, speed);
    }
  }, [speed, glare]);

  const combinedStyle = {
    transformStyle: "preserve-3d",
    willChange: "transform",
    ...(glare
      ? { position: "relative", overflow: "hidden" }
      : {}),
    ...style,
  };

  return (
    <div
      ref={ref}
      className={className}
      style={combinedStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
      {glare && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            background: `radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.3) 0%, transparent 60%)`,
            opacity: "var(--glare-opacity, 0)",
            transition: "opacity 0.3s ease",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      )}
    </div>
  );
};

export default Tilt3D;
