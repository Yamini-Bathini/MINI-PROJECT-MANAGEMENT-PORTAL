import React, { useRef, useEffect } from "react";

const SHAPES = [
  { type: "sphere", size: 60, opacity: 0.06 },
  { type: "cube", size: 40, opacity: 0.04 },
  { type: "sphere", size: 80, opacity: 0.03 },
  { type: "cube", size: 30, opacity: 0.05 },
  { type: "sphere", size: 50, opacity: 0.04 },
];

const FloatingShape = ({ index, type, size, opacity }) => {
  const ref = useRef(null);
  const startX = useRef(Math.random() * 100);
  const startY = useRef(Math.random() * 100);
  const driftX = useRef((Math.random() - 0.5) * 2);
  const driftY = useRef((Math.random() - 0.5) * 2);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const animate = () => {
      if (!el) return;
      const time = Date.now() / 3000;
      const baseX = startX.current;
      const baseY = startY.current;
      const xOffset = Math.sin(time * 0.5 + index) * 8 + driftX.current * time;
      const yOffset = Math.cos(time * 0.4 + index * 1.3) * 6 + driftY.current * time;
      const rotate = Math.sin(time * 0.3 + index) * 15;

      el.style.transform = `translate(${xOffset}px, ${yOffset}px) rotate(${rotate}deg)`;
      requestAnimationFrame(animate);
    };

    const frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [index]);

  const shapeStyle = {
    position: "fixed",
    width: size,
    height: size,
    left: `${startX.current}%`,
    top: `${startY.current}%`,
    opacity: opacity,
    pointerEvents: "none",
    zIndex: 0,
    willChange: "transform",
  };

  if (type === "sphere") {
    return (
      <div
        ref={ref}
        style={{
          ...shapeStyle,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, rgba(102,126,234,0.5), rgba(118,75,162,0.2))",
          boxShadow: "inset -4px -4px 12px rgba(0,0,0,0.1)",
        }}
      />
    );
  }

  return (
    <div
      ref={ref}
      style={{
        ...shapeStyle,
        borderRadius: "8px",
        background: "linear-gradient(135deg, rgba(102,126,234,0.4), rgba(79,172,254,0.2))",
        border: "1px solid rgba(102,126,234,0.1)",
      }}
    />
  );
};

const FloatingShapes3D = () => {
  return (
    <>
      {SHAPES.map((shape, i) => (
        <FloatingShape
          key={i}
          index={i}
          type={shape.type}
          size={shape.size}
          opacity={shape.opacity}
        />
      ))}
    </>
  );
};

export default FloatingShapes3D;
