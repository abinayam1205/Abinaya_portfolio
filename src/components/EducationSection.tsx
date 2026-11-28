import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Award, Sparkles } from "lucide-react";
import { educationData } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      const items = itemRefs.current.filter(Boolean);
      gsap.fromTo(
        items,
        { x: 28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      aria-label="Education"
      className="relative w-full bg-transparent py-24 lg:py-28 overflow-hidden"
    >
      <div className="content-container relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 lg:mb-16">
          <span className="font-mono-tag text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#D8B4FE] mb-3">
            ACADEMIC JOURNEY
          </span>
          <h2
            className="font-heading font-extrabold uppercase tracking-tight text-[#FFFFFF] leading-none"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}
          >
            EDUCATION.
          </h2>
          <div
            aria-hidden="true"
            className="mt-4 h-[3px] w-14 rounded-full bg-[#A855F7] shadow-[0_0_16px_rgba(168,85,247,0.75)]"
          />
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-10 sm:pl-14">
          {/* Glowing Vertical Line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{
              transformOrigin: "top center",
              background:
                "linear-gradient(to bottom, #A855F7 0%, #C084FC 60%, rgba(168,85,247,0.15) 100%)",
            }}
            className="absolute left-4 sm:left-6 top-2 bottom-2 w-[2px] rounded-full shadow-[0_0_16px_rgba(168,85,247,0.5)]"
          />

          {educationData.map((edu, index) => (
            <div
              key={edu.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="relative mb-8 last:mb-0"
            >
              {/* Timeline Node Icon */}
              <div
                aria-hidden="true"
                className="absolute -left-10 sm:-left-12 top-6 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0B0715] border-2 border-[#A855F7] flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.65)]"
              >
                <GraduationCap size={16} className="text-[#D8B4FE]" />
              </div>

              {/* Glass Timeline Card */}
              <div className="rounded-3xl bg-[#0B0715]/75 border border-[#A855F7]/30 backdrop-blur-xl p-6 sm:p-8 shadow-[0_0_40px_rgba(192,132,252,0.14)] hover:border-[#C084FC]/60 hover:shadow-[0_0_52px_rgba(192,132,252,0.26)] transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#A855F7]/15 border border-[#A855F7]/40 font-mono-tag text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#D8B4FE]">
                    <Sparkles size={12} className="text-[#A855F7]" />
                    <span>{edu.status}</span>
                  </span>

                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#05020D] border border-[#C084FC]/45 font-mono-tag text-xs font-bold text-[#FFFFFF] shadow-[0_0_18px_rgba(192,132,252,0.25)]">
                    <Award size={14} className="text-[#A855F7]" />
                    <span>CGPA: {edu.cgpa}</span>
                  </span>
                </div>

                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#FFFFFF] mb-2">
                  {edu.institution}
                </h3>
                <p className="font-body text-sm sm:text-base text-[#D8B4FE] font-medium">
                  {edu.degree}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
