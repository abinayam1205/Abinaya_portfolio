import React, { useEffect, useRef, useState } from "react";
import { marqueeTools } from "../data/skillsData";

export const SkillsMarquee: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const offsetRef = useRef(0);
  const velocityBoostRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let lastScrollY = window.scrollY;
    let rafId = 0;
    let lastTime = performance.now();

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      velocityBoostRef.current = Math.min(velocityBoostRef.current + delta * 0.08, 4.5);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const track = trackRef.current;
      if (track) {
        if (!pausedRef.current) {
          const baseSpeed = 38; // px per second
          const speed = baseSpeed * (1 + velocityBoostRef.current);
          offsetRef.current -= speed * dt;

          const halfWidth = track.scrollWidth / 2;
          if (halfWidth > 0 && Math.abs(offsetRef.current) >= halfWidth) {
            offsetRef.current += halfWidth;
          }

          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }

        // Decay scroll velocity boost smoothly
        velocityBoostRef.current *= 0.94;
        if (velocityBoostRef.current < 0.01) velocityBoostRef.current = 0;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const items = [...marqueeTools, ...marqueeTools];

  return (
    <div
      className="relative w-full overflow-hidden py-6 mt-16 select-none"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        ref={trackRef}
        className={`flex items-center gap-10 w-max will-change-transform ${
          reducedMotion ? "flex-wrap justify-center w-full" : ""
        }`}
      >
        {(reducedMotion ? marqueeTools : items).map((tool, index) => (
          <div key={`${tool}-${index}`} className="flex items-center gap-10">
            <span
              className="font-heading font-extrabold uppercase tracking-wider text-2xl sm:text-3xl md:text-4xl transition-colors duration-300 cursor-default"
              style={{
                WebkitTextStroke: "1px rgba(216, 180, 254, 0.45)",
                color: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#A855F7";
                e.currentTarget.style.webkitTextStroke = "1px #A855F7";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "transparent";
                e.currentTarget.style.webkitTextStroke =
                  "1px rgba(216, 180, 254, 0.45)";
              }}
            >
              {tool}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#A855F7]/50"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsMarquee;

