import React, { useRef, useEffect, useCallback } from "react";

const PARTICLE_COUNT = 120;
const CONNECTION_DIST = 150;
const MOUSE_INFLUENCE = 80;
const GRADIENT_COLORS = [
  { r: 102, g: 126, b: 234 }, // primary blue
  { r: 118, g: 75, b: 162 },  // secondary purple
  { r: 79, g: 172, b: 254 },  // info blue
  { r: 67, g: 233, b: 123 },  // success green
];

class Particle {
  constructor(w, h) {
    this.reset(w, h);
    this.pulseSpeed = 0.005 + Math.random() * 0.015;
    this.pulsePhase = Math.random() * Math.PI * 2;
    this.color = GRADIENT_COLORS[Math.floor(Math.random() * GRADIENT_COLORS.length)];
    this.baseRadius = this.radius;
    this.glowIntensity = 0.3 + Math.random() * 0.7;
  }

  reset(w, h) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 3.5 + 1;
    this.baseVx = this.vx;
    this.baseVy = this.vy;
    this.opacity = 0.2 + Math.random() * 0.5;
    this.color = GRADIENT_COLORS[Math.floor(Math.random() * GRADIENT_COLORS.length)];
    this.baseRadius = this.radius;
    this.glowIntensity = 0.3 + Math.random() * 0.7;
    this.pulseSpeed = 0.005 + Math.random() * 0.015;
    this.pulsePhase = Math.random() * Math.PI * 2;
  }

  update(w, h, mouseX, mouseY, time) {
    // Mouse repulsion
    if (mouseX !== null && mouseY !== null) {
      const dx = this.x - mouseX;
      const dy = this.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MOUSE_INFLUENCE && dist > 0) {
        const force = ((MOUSE_INFLUENCE - dist) / MOUSE_INFLUENCE);
        const angle = Math.atan2(dy, dx);
        this.vx += Math.cos(angle) * force * 0.8;
        this.vy += Math.sin(angle) * force * 0.8;
      }
    }

    // Return to base velocity (smooth drift)
    this.vx += (this.baseVx - this.vx) * 0.008;
    this.vy += (this.baseVy - this.vy) * 0.008;

    this.x += this.vx;
    this.y += this.vy;

    // Wrap around edges with padding
    const edgePad = 20;
    if (this.x < -edgePad) this.x = w + edgePad;
    if (this.x > w + edgePad) this.x = -edgePad;
    if (this.y < -edgePad) this.y = h + edgePad;
    if (this.y > h + edgePad) this.y = -edgePad;

    // Pulse effect
    this.radius = this.baseRadius + Math.sin(time * this.pulseSpeed + this.pulsePhase) * this.baseRadius * 0.5;
  }

  draw(ctx) {
    // Glow (reduced radius for performance)
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 2.5);
    gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity * this.glowIntensity * 0.2})`);
    gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius * 2.5, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Core
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`;
    ctx.fill();
  }
}

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: null, y: null });
  const frameRef = useRef(null);
  const timeRef = useRef(0);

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

    // Initialize particles
    particlesRef.current = Array.from(
      { length: PARTICLE_COUNT },
      () => new Particle(w, h)
    );

    const handleMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleLeave = () => {
      mouseRef.current = { x: null, y: null };
    };

    window.addEventListener("mousemove", handleMouse);
    window.addEventListener("mouseleave", handleLeave);

    const animate = () => {
      const currentCanvas = canvasRef.current;
      if (!currentCanvas) return;

      timeRef.current += 1;

      const currentW = window.innerWidth;
      const currentH = window.innerHeight;

      ctx.clearRect(0, 0, currentW, currentH);

      // Check theme
      const theme = document.documentElement.getAttribute("data-bs-theme");
      const isDarkMode = theme === "dark";

      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      // Update particles
      for (const p of particles) {
        p.update(currentW, currentH, mouse?.x, mouse?.y, timeRef.current);
      }

      // Draw connections first (behind particles)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const alpha = (CONNECTION_DIST - dist) / CONNECTION_DIST;
            const avgR = Math.round(
              (particles[i].color.r + particles[j].color.r) / 2
            );
            const avgG = Math.round(
              (particles[i].color.g + particles[j].color.g) / 2
            );
            const avgB = Math.round(
              (particles[i].color.b + particles[j].color.b) / 2
            );
            const opacity = isDarkMode ? alpha * 0.12 : alpha * 0.06;

            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${avgR}, ${avgG}, ${avgB}, ${opacity})`;
            ctx.lineWidth = Math.max(alpha * 1.2, 0.3);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        p.draw(ctx);
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      resize(canvas);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("resize", handleResize);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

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

export default ParticleBackground;
