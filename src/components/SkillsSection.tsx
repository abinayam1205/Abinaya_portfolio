import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillRowsData } from "../data/skillsData";
import SkillsMarquee from "./SkillsMarquee";

gsap.registerPlugin(ScrollTrigger);

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);
  const dividersRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<(HTMLDivElement | null)[]>([]);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [headerRef.current, underlineRef.current, ...rowsRef.current],
          { opacity: 1, y: 0, scaleX: 1 }
        );
        progressRef.current.forEach((el, i) => {
          if (el) {
            gsap.set(el, { scaleX: skillRowsData[i].percent / 100 });
          }
        });
        return;
      }

      // Header split-text + subtle glitch flicker reveal
      if (headerRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            once: true,
          },
        });

        tl.fromTo(
          headerRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
        );

        if (titleRef.current) {
          tl.to(
            titleRef.current,
            {
              x: -2,
              opacity: 0.85,
              duration: 0.05,
              yoyo: true,
              repeat: 3,
              ease: "none",
            },
            "-=0.35"
          );
        }

        if (underlineRef.current) {
          tl.fromTo(
            underlineRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.6, ease: "power3.out" },
            "-=0.25"
          );
        }
      }

      // Staggered rows + 1px divider draw + 2px progress fill
      rowsRef.current.forEach((row, index) => {
        if (!row) return;
        const divider = dividersRef.current[index];
        const progress = progressRef.current[index];
        const targetScale = skillRowsData[index].percent / 100;

        const rowTl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            once: true,
          },
          delay: index * 0.12,
        });

        rowTl.fromTo(
          row,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }
        );

        if (divider) {
          rowTl.fromTo(
            divider,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.7, ease: "power3.out" },
            "<"
          );
        }

        if (progress) {
          rowTl.fromTo(
            progress,
            { scaleX: 0 },
            { scaleX: targetScale, duration: 1.2, ease: "power3.out" },
            "-=0.35"
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-label="Skills"
      className="relative w-full bg-[#05020D] py-24 lg:py-32 overflow-x-clip"
    >
      <div className="content-container relative z-10">
        {/* Centered Header */}
        <div
          ref={headerRef}
          className="flex flex-col items-center text-center mb-16 lg:mb-20"
        >
          <span className="font-mono-tag text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#D8B4FE] mb-3">
            EXPERTISE
          </span>
          <h2
            ref={titleRef}
            className="font-heading font-extrabold uppercase tracking-tight text-[#FFFFFF] leading-none"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          >
            SKILLS.
          </h2>
          <div
            ref={underlineRef}
            aria-hidden="true"
            className="mt-4 h-[2px] w-14 origin-center rounded-full bg-[#A855F7]"
          />
        </div>

        {/* Clean Category Rows (no cards, no boxes) */}
        <div className="mx-auto max-w-[1100px] border-t border-white/12">
          {skillRowsData.map((row, index) => {
            const isHovered = hoveredIndex === index;
            const isDimmed = hoveredIndex !== null && hoveredIndex !== index;

            return (
              <div
                key={row.id}
                ref={(el) => {
                  rowsRef.current[index] = el;
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                data-cursor="grow"
                className={`group relative py-7 sm:py-8 transition-opacity duration-300 ${
                  isDimmed ? "opacity-50" : "opacity-100"
                }`}
              >
                {/* Subtle soft Lavender hover glow behind row */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -mx-4 rounded-xl bg-gradient-to-r from-[#A855F7]/8 via-[#C084FC]/6 to-transparent transition-opacity duration-300 ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* 3-Part Row Content */}
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-baseline gap-3 md:gap-6">
                  {/* 1. Left: Number + Category */}
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono-tag text-xs font-semibold text-[#D8B4FE]">
                      {row.num}
                    </span>
                    <h3
                      className={`font-heading font-extrabold uppercase tracking-tight text-xl sm:text-2xl transition-all duration-300 ${
                        isHovered
                          ? "translate-x-2 text-[#D8B4FE]"
                          : "translate-x-0 text-[#FFFFFF]"
                      }`}
                    >
                      {row.category}
                    </h3>
                  </div>

                  {/* 2. Center: Skills separated by dots */}
                  <div className="md:col-span-6">
                    <p
                      className={`font-body text-sm sm:text-base transition-colors duration-300 ${
                        isHovered ? "text-[#FFFFFF]" : "text-[#FFFFFF]/70"
                      }`}
                    >
                      {row.skills.join("  ·  ")}
                    </p>
                  </div>

                  {/* 3. Right: Level label */}
                  <div className="md:col-span-2 md:text-right">
                    <span className="font-mono-tag text-[11px] uppercase tracking-[0.2em] text-[#D8B4FE]/80">
                      {row.level}
                    </span>
                  </div>
                </div>

                {/* Thin 1px divider line + 2px progress line */}
                <div className="relative mt-6 h-[2px] w-full">
                  <div
                    ref={(el) => {
                      dividersRef.current[index] = el;
                    }}
                    className="absolute bottom-0 left-0 h-[1px] w-full origin-left bg-white/12"
                  />
                  <div
                    ref={(el) => {
                      progressRef.current[index] = el;
                    }}
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#A855F7] to-[#C084FC] transition-all duration-300 ${
                      isHovered
                        ? "brightness-125 shadow-[0_0_12px_rgba(168,85,247,0.6)]"
                        : "brightness-100"
                    }`}
                    style={{ transform: "scaleX(0)" }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Outlined Tools Marquee */}
        <SkillsMarquee />
      </div>
    </section>
  );
};

export default SkillsSection;
