import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
  color: string;
  glowColor: string;
  alpha: number;
  baseAlpha: number;
  vy: number;
  vx: number;
  depth: number;
  pulsePhase: number;
  pulseSpeed: number;
  swaySpeed: number;
}

interface Streak {
  x: number;
  y: number;
  length: number;
  width: number;
  angle: number;
  speed: number;
  alpha: number;
  maxAlpha: number;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking for parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Normalized from -1 to 1
      targetMouseX = (e.clientX / width - 0.5) * 2;
      targetMouseY = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle high DPI
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Palette: #A855F7 (primary), #C084FC (lavender), #D8B4FE (light), #FFFFFF (hot center)
    const particleColors = [
      { color: "#FFFFFF", glow: "rgba(216, 180, 254, 0.9)", isCrisp: true },
      { color: "#D8B4FE", glow: "rgba(192, 132, 252, 0.8)", isCrisp: true },
      { color: "#C084FC", glow: "rgba(168, 85, 247, 0.7)", isCrisp: false },
      { color: "#A855F7", glow: "rgba(147, 51, 234, 0.6)", isCrisp: false },
    ];

    // Create 75 particles with varying depths and speeds
    const particleCount = width < 768 ? 45 : 75;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const depth = Math.random() * 0.8 + 0.2; // 0.2 (distant) to 1.0 (foreground)
      const colorSpec = particleColors[Math.floor(Math.random() * particleColors.length)];
      
      // Depth decides size and blur
      let radius = 1.2;
      let baseAlpha = 0.6;
      if (depth > 0.8) {
        radius = Math.random() * 2.2 + 2.0; // foreground ember
        baseAlpha = Math.random() * 0.4 + 0.5;
      } else if (depth > 0.4) {
        radius = Math.random() * 1.5 + 1.0; // midground spark
        baseAlpha = Math.random() * 0.3 + 0.4;
      } else {
        radius = Math.random() * 8.0 + 4.0; // deep soft glowing orb
        baseAlpha = Math.random() * 0.12 + 0.05;
      }

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        baseX: 0,
        baseY: 0,
        radius,
        color: colorSpec.color,
        glowColor: colorSpec.glow,
        alpha: baseAlpha,
        baseAlpha,
        vy: -(Math.random() * 0.45 + 0.2) * depth,
        vx: (Math.random() - 0.5) * 0.2,
        depth,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        swaySpeed: Math.random() * 0.015 + 0.008,
      });
    }

    // Occasional thin diagonal light streaks (drifting at ~ -35 degrees)
    const streaks: Streak[] = [
      {
        x: width * 0.2,
        y: height * 0.1,
        length: 360,
        width: 1.2,
        angle: -35 * (Math.PI / 180),
        speed: 0.35,
        alpha: 0.35,
        maxAlpha: 0.55,
      },
      {
        x: width * 0.7,
        y: height * 0.45,
        length: 480,
        width: 1.5,
        angle: -35 * (Math.PI / 180),
        speed: 0.42,
        alpha: 0.25,
        maxAlpha: 0.45,
      },
      {
        x: width * 0.85,
        y: height * 0.15,
        length: 280,
        width: 1.0,
        angle: -35 * (Math.PI / 180),
        speed: 0.28,
        alpha: 0.2,
        maxAlpha: 0.35,
      },
    ];

    let time = 0;

    const render = () => {
      time += 1;

      // Smooth mouse lerp
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle ambient purple lighting on canvas
      const bgGrad1 = ctx.createRadialGradient(
        width * 0.78,
        height * 0.45,
        50,
        width * 0.78,
        height * 0.45,
        width * 0.45
      );
      bgGrad1.addColorStop(0, "rgba(168, 85, 247, 0.16)");
      bgGrad1.addColorStop(0.5, "rgba(124, 58, 237, 0.06)");
      bgGrad1.addColorStop(1, "rgba(5, 2, 13, 0)");
      ctx.fillStyle = bgGrad1;
      ctx.fillRect(0, 0, width, height);

      const bgGrad2 = ctx.createRadialGradient(
        width * 0.18,
        height * 0.65,
        40,
        width * 0.18,
        height * 0.65,
        width * 0.35
      );
      bgGrad2.addColorStop(0, "rgba(147, 51, 234, 0.08)");
      bgGrad2.addColorStop(1, "rgba(5, 2, 13, 0)");
      ctx.fillStyle = bgGrad2;
      ctx.fillRect(0, 0, width, height);

      // 2. Render and animate diagonal light streaks
      for (const streak of streaks) {
        if (!prefersReducedMotion) {
          streak.x += Math.cos(streak.angle + Math.PI / 2) * streak.speed;
          streak.y += Math.sin(streak.angle + Math.PI / 2) * streak.speed;

          // Wrap streak around screen
          if (streak.y > height + 200 || streak.x < -300) {
            streak.x = Math.random() * width + 200;
            streak.y = -100;
          }
        }

        ctx.save();
        ctx.translate(streak.x, streak.y);
        ctx.rotate(streak.angle);

        const streakGrad = ctx.createLinearGradient(-streak.length / 2, 0, streak.length / 2, 0);
        streakGrad.addColorStop(0, "rgba(168, 85, 247, 0)");
        streakGrad.addColorStop(0.3, "rgba(168, 85, 247, " + streak.alpha * 0.6 + ")");
        streakGrad.addColorStop(0.5, "rgba(216, 180, 254, " + streak.alpha + ")");
        streakGrad.addColorStop(0.7, "rgba(192, 132, 252, " + streak.alpha * 0.6 + ")");
        streakGrad.addColorStop(1, "rgba(168, 85, 247, 0)");

        ctx.strokeStyle = streakGrad;
        ctx.lineWidth = streak.width;
        ctx.beginPath();
        ctx.moveTo(-streak.length / 2, 0);
        ctx.lineTo(streak.length / 2, 0);
        ctx.stroke();

        ctx.restore();
      }

      // 3. Render and animate floating purple particles / embers
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.y += p.vy;
          p.x += Math.sin(time * p.swaySpeed + p.pulsePhase) * 0.45;

          // Wrap around top/bottom
          if (p.y < -30) {
            p.y = height + 20;
            p.x = Math.random() * width;
          }
          if (p.x < -30) p.x = width + 20;
          if (p.x > width + 30) p.x = -20;
        }

        // Apply mouse parallax offset based on depth
        const parallaxX = mouseX * 22 * p.depth;
        const parallaxY = mouseY * 18 * p.depth;

        const currentX = p.x + parallaxX;
        const currentY = p.y + parallaxY;

        // Subtle pulsing opacity
        const pulse = Math.sin(time * p.pulseSpeed + p.pulsePhase) * 0.25;
        const currentAlpha = Math.max(0.04, Math.min(1, p.baseAlpha + pulse));

        ctx.save();
        ctx.globalAlpha = currentAlpha;

        if (p.radius > 4) {
          // Large soft background glowing orb
          const orbGrad = ctx.createRadialGradient(
            currentX,
            currentY,
            0,
            currentX,
            currentY,
            p.radius * 2
          );
          orbGrad.addColorStop(0, p.glowColor);
          orbGrad.addColorStop(0.4, "rgba(168, 85, 247, 0.15)");
          orbGrad.addColorStop(1, "transparent");
          ctx.fillStyle = orbGrad;
          ctx.beginPath();
          ctx.arc(currentX, currentY, p.radius * 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Crisp or medium glowing ember
          ctx.shadowBlur = p.radius * 5;
          ctx.shadowColor = p.glowColor;
          ctx.fillStyle = p.color;

          ctx.beginPath();
          ctx.arc(currentX, currentY, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30"
      style={{ background: "transparent" }}
      aria-hidden="true"
    />
  );
}
