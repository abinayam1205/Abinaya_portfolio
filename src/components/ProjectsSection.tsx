import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Code2 } from "lucide-react";
import {
  featuredProjectsData,
  type FeaturedProjectItem,
} from "../data/portfolioData";
import ProjectModal from "./ProjectModal";

gsap.registerPlugin(ScrollTrigger);

const DEG_TO_RAD = Math.PI / 180;

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const titleCharsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const glitchRef = useRef<HTMLDivElement>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [selectedProject, setSelectedProject] =
    useState<FeaturedProjectItem | null>(null);
  const [isSimpleMode, setIsSimpleMode] = useState(false);

  useEffect(() => {
    const checkSimple = () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const mobileOrTablet = window.innerWidth < 1024;
      setIsSimpleMode(reduced || mobileOrTablet);
    };
    checkSimple();
    window.addEventListener("resize", checkSimple);
    return () => window.removeEventListener("resize", checkSimple);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // 1. Header split-text + quick RGB-split glitch flicker on enter
      if (!prefersReducedMotion) {
        const chars = titleCharsRef.current.filter(Boolean);
        gsap.fromTo(
          chars,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.04,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );

        if (glitchRef.current) {
          ScrollTrigger.create({
            trigger: headerRef.current,
            start: "top 85%",
            once: true,
            onEnter: () => {
              gsap
                .timeline()
                .set(glitchRef.current, { opacity: 0.9, x: -4 })
                .to(glitchRef.current, { x: 5, duration: 0.05 })
                .to(glitchRef.current, { x: -3, duration: 0.05 })
                .to(glitchRef.current, { opacity: 0, x: 0, duration: 0.08 });
            },
          });
        }
      }

      // 2. Mobile / Tablet / Reduced Motion: simple responsive grid fade-in
      if (isSimpleMode) {
        const cards = cardRefs.current.filter(Boolean);
        if (!prefersReducedMotion && cards.length) {
          gsap.fromTo(
            cards,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: stageRef.current,
                start: "top 85%",
                once: true,
              },
            }
          );
        }
        return;
      }

      // 3. Desktop: Pinned 3D Circular Orbit -> Row 1 (01-03) -> Row 2 (04-06)
      const total = featuredProjectsData.length;
      const radius = 980;
      const cardW = 420;
      const cardH = 285;
      const gapX = 28;
      const gapY = 22;

      const updateCards = (progress: number, velocity: number) => {
        const stage = stageRef.current;
        if (!stage) return;

        const stageH = stage.clientHeight || 620;
        // Scale front orbit card to ~760-800px wide x ~490-515px tall, clamped to fit stage below header
        const maxFrontScale = Math.min(1.8, (stageH * 0.88) / cardH);
        const minGridScale = Math.min(1, (stageH * 0.9) / (cardH * 2 + gapY));

        // Phase 1 (0.00 -> 0.52): 360° 3D circular orbit
        // Phase 2 (0.52 -> 0.72): Row 1 (01, 02, 03) arranges into top 3-column row
        // Phase 3 (0.72 -> 0.92): Row 2 (04, 05, 06) reveals into bottom 3-column row while Row 1 stays visible
        // Phase 4 (0.92 -> 1.00): Hold both rows before pin release
        const orbitProgress = Math.min(1, progress / 0.52);
        const ringAngleDeg = orbitProgress * 360;
        const velocityOffset = gsap.utils.clamp(-8, 8, velocity / 350);

        const colStep = cardW * minGridScale + gapX;
        const rowStep = cardH * minGridScale + gapY;

        featuredProjectsData.forEach((_, i) => {
          const el = cardRefs.current[i];
          if (!el) return;

          const baseAngle = i * (360 / total);
          const curAngleDeg = baseAngle + ringAngleDeg + velocityOffset;
          const rad = curAngleDeg * DEG_TO_RAD;

          const rx = Math.sin(rad) * radius;
          const rz = Math.cos(rad) * radius - radius;
          const ry = Math.sin(rad * 2) * 24;
          const rotY = curAngleDeg;
          const ringTiltX = 8 * Math.cos(rad);

          const depthNorm = (rz + 2 * radius) / (2 * radius); // 0 back -> 1 front
          const isFront = depthNorm > 0.86;
          // Smoothly enlarge front card up to ~760x505px
          const frontBoost = Math.pow(depthNorm, 3);
          const ringScale = 0.65 + frontBoost * (maxFrontScale - 0.65);
          const ringOpacity = Math.max(
            0.14,
            Math.min(1, 0.14 + depthNorm * 0.92)
          );

          const col = i % 3;
          const row = Math.floor(i / 3);
          const gx = (col - 1) * colStep;
          const gy = (row - 0.5) * rowStep + 8;

          // Two distinct scroll stages: Row 1 (0.52->0.70), then Row 2 (0.72->0.90)
          const rowStart = row === 0 ? 0.52 : 0.72;
          const colStagger = col * 0.025;
          const morphRaw = (progress - (rowStart + colStagger)) / 0.15;
          const morph = gsap.parseEase("power3.inOut")(
            Math.max(0, Math.min(1, morphRaw))
          );

          const normalizedRotY = ((rotY + 180) % 360) - 180;

          const x = gsap.utils.interpolate(rx, gx, morph);
          const y = gsap.utils.interpolate(ry, gy, morph);
          const z = gsap.utils.interpolate(rz, 0, morph);
          const rY = gsap.utils.interpolate(normalizedRotY, 0, morph);
          const rX = gsap.utils.interpolate(ringTiltX, 0, morph);
          const sc = gsap.utils.interpolate(ringScale, minGridScale, morph);

          // While Row 1 is settling (0.52 -> 0.72), keep Row 2 slightly dimmed until its reveal stage
          const row2WaitFade =
            row === 1 && progress > 0.52 && progress < 0.72
              ? gsap.utils.interpolate(ringOpacity, 0.2, (progress - 0.52) / 0.1)
              : ringOpacity;
          const op = gsap.utils.interpolate(row2WaitFade, 1, morph);

          gsap.set(el, {
            x,
            y,
            z,
            rotationY: rY,
            rotationX: rX,
            scale: sc,
            opacity: op,
            zIndex: morph > 0.5 ? 20 + i : Math.round(depthNorm * 100),
          });

          if (morph > 0.8 || isFront) {
            el.dataset.active = "true";
          } else {
            el.dataset.active = "false";
          }
        });
      };

      updateCards(0, 0);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=4400",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          updateCards(self.progress, self.getVelocity());
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isSimpleMode]);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isSimpleMode) return;
    const card = e.currentTarget;
    if (card.dataset.active !== "true") return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotationY: nx * 9,
      rotationX: -ny * 9,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isSimpleMode) return;
    const card = e.currentTarget;
    if (card.dataset.active !== "true") return;
    gsap.to(card, {
      rotationY: 0,
      rotationX: 0,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const titleLetters = "PROJECTS.".split("");

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        aria-label="Featured Projects"
        className={`relative w-full bg-transparent overflow-x-clip ${
          isSimpleMode
            ? "py-20 sm:py-24"
            : "h-screen flex flex-col pt-20 pb-4"
        }`}
      >
        {/* Dedicated Pinned Header Area */}
        <div
          ref={headerRef}
          className="relative z-40 flex flex-col items-center text-center px-4 mb-4 shrink-0"
        >
          <span className="font-mono-tag text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#D8B4FE] mb-1.5">
            FEATURED WORKS
          </span>

          <div className="relative inline-flex items-center justify-center">
            <h2
              className="font-heading font-extrabold uppercase tracking-tight text-[#FFFFFF] leading-none flex"
              style={{ fontSize: "clamp(2rem, 4.2vw, 3.4rem)" }}
            >
              {titleLetters.map((char, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    titleCharsRef.current[idx] = el;
                  }}
                  className="inline-block"
                >
                  {char}
                </span>
              ))}
            </h2>

            <div
              ref={glitchRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0"
            >
              <span
                className="font-heading font-extrabold uppercase tracking-tight leading-none text-[#A855F7]"
                style={{
                  fontSize: "clamp(2rem, 4.2vw, 3.4rem)",
                  textShadow: "-3px 0 #D8B4FE, 3px 0 #C084FC",
                }}
              >
                PROJECTS.
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-2.5 h-[3px] w-14 rounded-full bg-[#A855F7] shadow-[0_0_16px_rgba(168,85,247,0.75)]"
          />
        </div>

        {/* 3D Orbit & Two-Stage Row Stage */}
        <div
          ref={stageRef}
          className={
            isSimpleMode
              ? "content-container relative z-20 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6"
              : "relative flex-1 w-full min-h-0 flex items-center justify-center"
          }
          style={
            isSimpleMode
              ? undefined
              : {
                  perspective: "1200px",
                  transformStyle: "preserve-3d",
                }
          }
        >
          {featuredProjectsData.map((project, index) => (
            <div
              key={project.number}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              onClick={() => setSelectedProject(project)}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ")
                  setSelectedProject(project);
              }}
              className={`group rounded-2xl bg-[#0B0715]/80 border border-[#A855F7]/30 backdrop-blur-xl flex flex-col justify-between shadow-[0_0_32px_rgba(192,132,252,0.16)] data-[active=true]:border-[#C084FC]/70 data-[active=true]:shadow-[0_0_52px_rgba(192,132,252,0.34)] hover:border-[#D8B4FE]/80 transition-[border-color,box-shadow] duration-300 cursor-pointer overflow-hidden will-change-transform ${
                isSimpleMode
                  ? "relative min-h-[320px]"
                  : "absolute w-[420px] h-[285px]"
              }`}
            >
              {/* Moving Lavender border sweep on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(115deg, transparent 20%, rgba(192,132,252,0.14) 50%, transparent 80%)",
                }}
              />

              {/* Full-bleed Project Preview Image */}
              <div className="relative h-32 w-full shrink-0 bg-[#05020D] overflow-hidden rounded-t-2xl border-b border-[#A855F7]/20">
                <img
                  src={project.previewImage}
                  alt={project.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0715]/75 via-transparent to-transparent pointer-events-none"
                />
                {/* Faded Background Project Number */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 right-3 font-heading font-extrabold text-4xl leading-none text-[#D8B4FE]/22 group-hover:text-[#D8B4FE]/45 transition-colors duration-300 select-none pointer-events-none"
                >
                  {project.number}
                </span>
              </div>

              {/* Spacious Card Content */}
              <div className="relative z-10 p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono-tag text-[9px] uppercase tracking-[0.16em] text-[#D8B4FE] mb-0.5">
                    {project.type}
                  </p>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-[#FFFFFF] leading-tight mb-1">
                    {project.name}
                  </h3>
                  <p className="font-body text-[11px] text-[#FFFFFF]/70 leading-snug line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full bg-[#05020D]/85 border border-[#A855F7]/30 text-[#FFFFFF]/85 font-mono-tag text-[8px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#A855F7]/15">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="inline-flex items-center gap-1 font-heading font-bold text-[10px] tracking-[0.14em] uppercase text-[#D8B4FE] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      <span>VIEW PROJECT</span>
                      <ArrowUpRight size={11} />
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono-tag text-[9px] uppercase tracking-[0.12em] text-[#FFFFFF]/70 hover:text-[#C084FC] transition-colors"
                    >
                      <Code2 size={11} />
                      <span>GITHUB</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};

export default ProjectsSection;
