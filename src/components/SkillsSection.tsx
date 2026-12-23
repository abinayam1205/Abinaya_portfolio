import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillCardsData } from "../data/skillsData";
import SkillIcon from "./SkillIcon";
import SkillsMarquee from "./SkillsMarquee";

gsap.registerPlugin(ScrollTrigger);

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const glitchRef = useRef<HTMLSpanElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);
  const dividersRef = useRef<(HTMLDivElement | null)[]>([]);
  const accentLinesRef = useRef<(HTMLDivElement | null)[]>([]);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [
            headerRef.current,
            underlineRef.current,
            ...rowsRef.current,
            ...dividersRef.current,
            ...accentLinesRef.current,
          ],
          { opacity: 1, y: 0, scaleX: 1 }
        );
        return;
      }

      // Header reveal + subtle violet glitch flicker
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

        if (glitchRef.current) {
          tl.set(glitchRef.current, { opacity: 0.9, x: -4 }, "-=0.35")
            .to(glitchRef.current, { x: 4, duration: 0.05 })
            .to(glitchRef.current, { x: -3, duration: 0.05 })
            .to(glitchRef.current, { opacity: 0, x: 0, duration: 0.08 });
        }

        if (underlineRef.current) {
          tl.fromTo(
            underlineRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.6, ease: "power3.out" },
            "-=0.2"
          );
        }
      }

      // Staggered cardless rows + 1px divider draw + 2px accent line fill
      rowsRef.current.forEach((row, index) => {
        if (!row) return;
        const divider = dividersRef.current[index];
        const accentLine = accentLinesRef.current[index];

        const rowTl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            once: true,
          },
          delay: index * 0.08,
        });

        rowTl.fromTo(
          row,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
        );

        if (divider) {
          rowTl.fromTo(
            divider,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.65, ease: "power3.out" },
            "<"
          );
        }

        if (accentLine) {
          rowTl.fromTo(
            accentLine,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.9, ease: "power3.out" },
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
      className="relative w-full bg-transparent py-20 lg:py-24 overflow-x-clip"
    >
      <div className="content-container relative z-10">
        {/* Centered Header */}
        <div
          ref={headerRef}
          className="flex flex-col items-center text-center mb-12 lg:mb-16"
        >
          <span className="font-mono-tag text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#D8B4FE] mb-3">
            EXPERTISE
          </span>

          <div className="relative inline-flex items-center justify-center">
            <h2
              ref={titleRef}
              className="font-heading font-extrabold uppercase tracking-tight text-[#FFFFFF] leading-none"
              style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)" }}
            >
              SKILLS.
            </h2>

            <span
              ref={glitchRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center font-heading font-extrabold uppercase tracking-tight leading-none text-[#A855F7] opacity-0"
              style={{
                fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)",
                textShadow: "-3px 0 #D8B4FE, 3px 0 #C084FC",
              }}
            >
              SKILLS.
            </span>
          </div>

          <div
            ref={underlineRef}
            aria-hidden="true"
            className="mt-4 h-[3px] w-16 origin-center rounded-full bg-[#A855F7] shadow-[0_0_16px_rgba(168,85,247,0.75)]"
          />
        </div>

        {/* Cardless Editorial Category Rows */}
        <div className="mx-auto max-w-[1100px] border-t border-white/12">
          {skillCardsData.map((item, index) => {
            const isHovered = hoveredIndex === index;
            const isDimmed = hoveredIndex !== null && hoveredIndex !== index;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  rowsRef.current[index] = el;
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                data-cursor="grow"
                className={`group relative py-6 sm:py-7 transition-opacity duration-300 ${
                  isDimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                {/* Soft radial ambient hover glow (no box/border) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -mx-6 bg-gradient-to-r from-[#A855F7]/10 via-[#C084FC]/5 to-transparent blur-xl transition-opacity duration-300 ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-baseline gap-3 md:gap-6">
                  {/* Left: Number + Category */}
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono-tag text-xs font-semibold text-[#D8B4FE]">
                      {item.num}
                    </span>
                    <h3
                      className={`font-heading font-extrabold uppercase tracking-tight text-xl sm:text-2xl transition-all duration-300 ${
                        isHovered
                          ? "translate-x-2 text-[#D8B4FE]"
                          : "translate-x-0 text-[#FFFFFF]"
                      }`}
                    >
                      {item.category}
                    </h3>
                  </div>

                  {/* Center: Plain inline skills with subtle icons (no boxes) */}
                  <div className="md:col-span-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-1.5 font-body text-sm sm:text-base transition-colors duration-300 ${
                          isHovered ? "text-[#FFFFFF]" : "text-[#FFFFFF]/75"
                        }`}
                      >
                        <SkillIcon
                          name={skill}
                          className={`w-3.5 h-3.5 transition-colors duration-300 ${
                            isHovered ? "text-[#D8B4FE]" : "text-[#A855F7]"
                          }`}
                        />
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Right: Skill count label */}
                  <div className="md:col-span-2 md:text-right">
                    <span className="font-mono-tag text-[11px] uppercase tracking-[0.2em] text-[#D8B4FE]/75">
                      {item.skills.length} TOOLS
                    </span>
                  </div>
                </div>

                {/* Thin 1px divider + 2px accent underline on hover */}
                <div className="relative mt-6 h-[2px] w-full">
                  <div
                    ref={(el) => {
                      dividersRef.current[index] = el;
                    }}
                    className="absolute bottom-0 left-0 h-[1px] w-full origin-left bg-white/12"
                  />
                  <div
                    ref={(el) => {
                      accentLinesRef.current[index] = el;
                    }}
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-transparent transition-opacity duration-300 ${
                      isHovered
                        ? "opacity-100 shadow-[0_0_12px_rgba(168,85,247,0.65)]"
                        : "opacity-35"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Outlined Tools Marquee */}
        <div className="mt-10">
          <SkillsMarquee />
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
