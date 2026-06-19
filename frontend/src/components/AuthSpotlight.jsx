import React, { useRef, useEffect, useCallback } from "react";

const PARTICLE_COUNT = 80;

class Star {
  constructor(w, h) {
    this.reset(w, h);
  }
  reset(w, h) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.size = Math.random() * 2 + 0.5;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.speed = Math.random() * 0.3 + 0.05;
    this.pulse = Math.random() * Math.PI * 2;
  }
  update(time) {
    this.pulse += 0.02;
    this.currentOpacity = this.opacity * (0.5 + 0.5 * Math.sin(this.pulse));
  }
  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${this.currentOpacity})`;
    ctx.fill();
  }
}

const AuthSpotlight = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const starsRef = useRef([]);
  const frameRef = useRef(null);

  const resize = useCallback((canvas) => {
    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    return { w, h, ctx };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { w, h, ctx } = resize(canvas);
    starsRef.current = Array.from({ length: PARTICLE_COUNT }, () => new Star(w, h));

    const handleMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouse);

    let time = 0;
    const animate = () => {
      time += 0.01;
      const currentW = window.innerWidth;
      const currentH = window.innerHeight;
      ctx.clearRect(0, 0, currentW, currentH);

      // Spotlight gradient - follows mouse
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const spotlightRadius = Math.max(currentW, currentH) * 0.8;

      // Dark background with radial spotlight
      const gradient = ctx.createRadialGradient(mx, my, 0, mx, my, spotlightRadius);
      gradient.addColorStop(0, "rgba(30, 30, 50, 1)");
      gradient.addColorStop(0.3, "rgba(15, 15, 30, 1)");
      gradient.addColorStop(0.6, "rgba(8, 8, 20, 1)");
      gradient.addColorStop(1, "rgba(3, 3, 10, 1)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, currentW, currentH);

      // Aurora glow layers
      const auroraGrad = ctx.createRadialGradient(
        currentW * 0.2 + Math.sin(time * 0.3) * 100,
        currentH * 0.3,
        0,
        currentW * 0.2 + Math.sin(time * 0.3) * 100,
        currentH * 0.3,
        currentW * 0.6
      );
      auroraGrad.addColorStop(0, `rgba(102, 126, 234, ${0.06 + 0.03 * Math.sin(time * 0.5)})`);
      auroraGrad.addColorStop(0.5, `rgba(118, 75, 162, ${0.04 + 0.02 * Math.sin(time * 0.4 + 1)})`);
      auroraGrad.addColorStop(1, "rgba(79, 172, 254, 0)");
      ctx.fillStyle = auroraGrad;
      ctx.fillRect(0, 0, currentW, currentH);

      // Secondary aurora
      const auroraGrad2 = ctx.createRadialGradient(
        currentW * 0.8 + Math.cos(time * 0.2) * 80,
        currentH * 0.6,
        0,
        currentW * 0.8 + Math.cos(time * 0.2) * 80,
        currentH * 0.6,
        currentW * 0.5
      );
      auroraGrad2.addColorStop(0, `rgba(79, 172, 254, ${0.04 + 0.02 * Math.sin(time * 0.3 + 2)})`);
      auroraGrad2.addColorStop(0.5, `rgba(102, 126, 234, ${0.03 + 0.01 * Math.sin(time * 0.5 + 3)})`);
      auroraGrad2.addColorStop(1, "rgba(118, 75, 162, 0)");
      ctx.fillStyle = auroraGrad2;
      ctx.fillRect(0, 0, currentW, currentH);

      // Third subtle aurora
      const auroraGrad3 = ctx.createRadialGradient(
        currentW * 0.5,
        currentH * 0.2,
        0,
        currentW * 0.5,
        currentH * 0.2,
        currentW * 0.4
      );
      auroraGrad3.addColorStop(0, `rgba(67, 233, 123, ${0.02 + 0.01 * Math.sin(time * 0.2 + 5)})`);
      auroraGrad3.addColorStop(1, "rgba(67, 233, 123, 0)");
      ctx.fillStyle = auroraGrad3;
      ctx.fillRect(0, 0, currentW, currentH);

      // Draw stars
      for (const star of starsRef.current) {
        star.update(time);
        star.draw(ctx);
      }

      // Spotlight glow ring around card area
      const glowGrad = ctx.createRadialGradient(
        currentW * 0.75, currentH * 0.5, 0,
        currentW * 0.75, currentH * 0.5, currentW * 0.35
      );
      glowGrad.addColorStop(0, "rgba(102, 126, 234, 0.03)");
      glowGrad.addColorStop(0.5, "rgba(118, 75, 162, 0.02)");
      glowGrad.addColorStop(1, "rgba(102, 126, 234, 0)");
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, currentW, currentH);

      frameRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => { resize(canvas); };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("resize", handleResize);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [resize]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
};

export default AuthSpotlight;
