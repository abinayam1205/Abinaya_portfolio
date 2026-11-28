import React, { useRef } from "react";
import { statsData } from "../data/portfolioData";
import { useStatsAnimations } from "../hooks/useStatsAnimations";

export const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);

  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const glitchRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dividerRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { onStripMouseMove, onStripMouseLeave } = useStatsAnimations({
    sectionRef,
    stripRef,
    sweepRef,
    cursorGlowRef,
    colRefs,
    numberRefs,
    glitchRefs,
    dividerRefs,
    items: statsData,
  });

  return (
    <section
      ref={sectionRef}
      id="stats"
      aria-label="Key Statistics"
      className="relative z-30 w-full bg-transparent px-4 sm:px-6 pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-24"
    >
      <div
        ref={stripRef}
        onMouseMove={onStripMouseMove}
        onMouseLeave={onStripMouseLeave}
        className="relative max-w-[1200px] mx-auto"
      >
        {/* Subtle cursor-following Electric Violet radial light across the 4-card row */}
        <div
          ref={cursorGlowRef}
          aria-hidden="true"
          className="stats-cursor-glow absolute top-0 left-0 w-[280px] h-[280px] rounded-full pointer-events-none opacity-0 will-change-transform z-0"
        />

        {/* 4 Separate Glass Boxes: 4 cols desktop / 2x2 tablet / 1 col mobile */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {statsData.map((stat, index) => (
            <div
              key={stat.id}
              ref={(el) => {
                colRefs.current[index] = el;
              }}
              className="stats-glass-strip group relative flex flex-col items-center justify-center text-center rounded-3xl backdrop-blur-xl py-10 px-6 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A855F7]/50 hover:shadow-[0_0_45px_rgba(192,132,252,0.28)] will-change-transform"
            >
              {/* Top-edge Lavender glow line */}
              <div
                aria-hidden="true"
                className="stats-top-glow absolute top-0 inset-x-0 h-[1.5px] pointer-events-none"
              />

              {/* Subtle bottom accent line */}
              <div
                ref={(el) => {
                  dividerRefs.current[index] = el;
                }}
                aria-hidden="true"
                className="stats-divider-h w-10 h-px mb-4 origin-top opacity-70"
              />

              {/* Large Heavy Wide Display Number + Glitch Layer */}
              <div className="relative flex items-baseline justify-center gap-0.5 mb-3">
                <span
                  ref={(el) => {
                    numberRefs.current[index] = el;
                  }}
                  className="font-heading font-extrabold tracking-tight tabular-nums leading-none text-[#FFFFFF] text-[clamp(2.75rem,4.2vw,3.75rem)] transition-all duration-300 group-hover:drop-shadow-[0_0_24px_rgba(192,132,252,0.65)]"
                >
                  {stat.decimals > 0 ? "0.00" : "0"}
                </span>

                <span
                  ref={(el) => {
                    glitchRefs.current[index] = el;
                  }}
                  aria-hidden="true"
                  className="stats-number-glitch pointer-events-none absolute left-0 top-0 font-heading font-extrabold tracking-tight tabular-nums leading-none text-[#D8B4FE] text-[clamp(2.75rem,4.2vw,3.75rem)] opacity-0"
                >
                  {stat.decimals > 0 ? "0.00" : "0"}
                </span>

                {stat.suffix && (
                  <span className="font-heading font-extrabold leading-none text-[#D8B4FE] text-[clamp(1.85rem,2.6vw,2.4rem)] transition-all duration-300 group-hover:drop-shadow-[0_0_18px_rgba(216,180,254,0.8)]">
                    {stat.suffix}
                  </span>
                )}
              </div>

              {/* Centered Uppercase Label */}
              <p className="font-mono-tag text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#FFFFFF]/70 group-hover:text-[#D8B4FE] transition-colors duration-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
