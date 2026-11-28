import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  baseOpacity: number;
  colorType: "blue" | "cyan" | "royal";
  blur: number;
  phase: number;
}

export default function BlueParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track mouse & scroll reaction
    let mouseX = width / 2;
    let mouseY = height / 2;
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onScroll = () => {
      const currentScrollY = window.scrollY;
      scrollVelocity = (currentScrollY - lastScrollY) * 0.15;
      lastScrollY = currentScrollY;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Initialize particles: smaller on mobile, rich on desktop
    const isMobile = width < 768;
    const count = isMobile ? 35 : 75;
    const particles: Particle[] = [];

    for (let i = 0; i < count; i++) {
      const isLargeOrb = Math.random() < 0.15;
      const size = isLargeOrb ? Math.random() * 8 + 4 : Math.random() * 3 + 1.2;
      const colorRand = Math.random();
      const colorType: "blue" | "cyan" | "royal" =
        colorRand < 0.45 ? "blue" : colorRand < 0.8 ? "cyan" : "royal";

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size,
        speedY: -(Math.random() * 0.4 + 0.15),
        speedX: (Math.random() - 0.5) * 0.25,
        opacity: Math.random() * 0.5 + 0.2,
        baseOpacity: Math.random() * 0.5 + 0.2,
        colorType,
        blur: isLargeOrb ? 12 : 4,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;
    const render = () => {
      time += 0.015;
      // Decay scroll velocity gradually
      scrollVelocity *= 0.92;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Drift + scroll reaction + subtle mouse attraction
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let mouseForceX = 0;
        let mouseForceY = 0;
        if (dist < 200 && dist > 1) {
          const force = (1 - dist / 200) * 0.4;
          mouseForceX = (dx / dist) * force;
          mouseForceY = (dy / dist) * force;
        }

        p.y += p.speedY - scrollVelocity * 0.6 + mouseForceY;
        p.x += p.speedX + Math.sin(time + p.phase) * 0.3 + mouseForceX;

        // Wrap boundaries
        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        } else if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        else if (p.x > width + 20) p.x = -20;

        // Pulsing glow
        const pulse = Math.sin(time * 2 + p.phase) * 0.15;
        const currentOpacity = Math.max(0.1, Math.min(1, p.baseOpacity + pulse));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        let colorRgb = "47, 107, 255"; // #2f6bff Electric blue
        if (p.colorType === "cyan") colorRgb = "34, 211, 238"; // #22d3ee Cyan
        else if (p.colorType === "royal") colorRgb = "29, 78, 216"; // #1d4ed8 Royal blue

        ctx.fillStyle = `rgba(${colorRgb}, ${currentOpacity})`;
        ctx.shadowBlur = p.blur;
        ctx.shadowColor = `rgba(${colorRgb}, 0.85)`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
    />
  );
}
