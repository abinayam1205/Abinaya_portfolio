import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutData } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentWrapRef = useRef<HTMLDivElement>(null);
  const bgGlowRef = useRef<HTMLDivElement>(null);

  // Title split & glitch refs
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const titleLeftRef = useRef<HTMLSpanElement>(null);
  const titleRightRef = useRef<HTMLSpanElement>(null);
  const glitchLayerRef = useRef<HTMLDivElement>(null);

  // Bio card refs
  const bioCardRef = useRef<HTMLDivElement>(null);
  const bioLinesRef = useRef<(HTMLElement | null)[]>([]);
  const pillRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Hanging portrait refs
  const portraitDropRef = useRef<HTMLDivElement>(null);
  const portraitPivotRef = useRef<HTMLDivElement>(null);
  const idleSwingTween = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const isMobile = window.innerWidth < 1024;
    const swingAngle = isMobile ? 1.0 : 2.2;

    const ctx = gsap.context(() => {
      // 1. Background Lavender glow parallax
      if (bgGlowRef.current) {
        gsap.fromTo(
          bgGlowRef.current,
          { y: -40 },
          {
            y: 50,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // 2. Title: quick RGB-split/violet glitch flicker on first enter
      if (glitchLayerRef.current) {
        ScrollTrigger.create({
          trigger: titleWrapRef.current,
          start: "top 85%",
          once: true,
          onEnter: () => {
            const gTl = gsap.timeline();
            gTl
              .set(glitchLayerRef.current, { opacity: 0.9, x: -4 })
              .to(glitchLayerRef.current, { x: 5, duration: 0.05 })
              .to(glitchLayerRef.current, { x: -3, duration: 0.05 })
              .to(glitchLayerRef.current, { x: 3, duration: 0.04 })
              .to(glitchLayerRef.current, {
                x: 0,
                opacity: 0,
                duration: 0.08,
                ease: "power2.out",
              });
          },
        });
      }

      // 3. Title: "ABOUT" and "ME." slide apart horizontally scrubbed to scroll
      if (titleLeftRef.current && titleRightRef.current) {
        gsap.to(titleLeftRef.current, {
          x: isMobile ? -18 : -48,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(titleRightRef.current, {
          x: isMobile ? 18 : 48,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // 4. Portrait idle swing (runs immediately so it's alive behind the Hero shatter)
      if (portraitPivotRef.current) {
        gsap.set(portraitPivotRef.current, { rotation: -swingAngle });
        idleSwingTween.current = gsap.to(portraitPivotRef.current, {
          rotation: swingAngle,
          duration: 2.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    }, sectionRef);

    return () => {
      idleSwingTween.current?.kill();
      ctx.revert();
    };
  }, []);

  // Mouse physics on hanging portrait frame (desktop)
  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!portraitPivotRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    idleSwingTween.current?.pause();
    gsap.to(portraitPivotRef.current, {
      rotation: nx * 9,
      x: nx * 12,
      y: ny * 8,
      duration: 0.45,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handlePortraitMouseLeave = () => {
    if (window.innerWidth < 1024) return;
    if (!portraitPivotRef.current) return;

    gsap.to(portraitPivotRef.current, {
      rotation: 0,
      x: 0,
      y: 0,
      duration: 1.0,
      ease: "elastic.out(1, 0.45)",
      overwrite: "auto",
      onComplete: () => {
        idleSwingTween.current?.play();
      },
    });
  };

  let pillIndex = 0;

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Me"
      className="relative min-h-screen w-full bg-transparent pt-16 pb-6 lg:pt-16 lg:pb-8 overflow-hidden flex flex-col justify-center"
    >
      {/* Parallax Lavender / Electric Violet Ambient Glow */}
      <div
        ref={bgGlowRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 25% 55%, rgba(192, 132, 252, 0.14) 0%, rgba(168, 85, 247, 0.06) 45%, transparent 75%), radial-gradient(ellipse 45% 45% at 78% 48%, rgba(168, 85, 247, 0.15) 0%, transparent 70%)",
        }}
      />

      <div
        ref={contentWrapRef}
        className="content-container relative z-10 w-full"
      >
        {/* Centered Header */}
        <div
          ref={titleWrapRef}
          className="flex flex-col items-center text-center mb-4 lg:mb-5"
        >
          <div className="relative inline-flex items-center justify-center">
            <h2
              className="font-heading font-extrabold uppercase tracking-tight text-[#FFFFFF] leading-none flex items-center gap-3 sm:gap-5"
              style={{ fontSize: "clamp(1.75rem, 3.6vw, 2.75rem)" }}
            >
              <span ref={titleLeftRef} className="inline-block">
                {aboutData.titleLeft}
              </span>
              <span ref={titleRightRef} className="inline-block">
                {aboutData.titleRight}
              </span>
            </h2>

            {/* RGB-split / violet glitch flicker overlay */}
            <div
              ref={glitchLayerRef}
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0"
            >
              <span
                className="font-heading font-extrabold uppercase tracking-tight leading-none text-[#A855F7]"
                style={{
                  fontSize: "clamp(1.75rem, 3.6vw, 2.75rem)",
                  textShadow: "-3px 0 #D8B4FE, 3px 0 #C084FC",
                }}
              >
                {aboutData.titleLeft} {aboutData.titleRight}
              </span>
            </div>
          </div>

          {/* Short Electric Violet Underline */}
          <div
            aria-hidden="true"
            className="mt-2.5 h-[3px] w-14 rounded-full bg-[#A855F7] shadow-[0_0_16px_rgba(168,85,247,0.75)]"
          />
        </div>

        {/* Two-Column Content: Portrait on Left, Bio Content on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center lg:items-stretch">
          {/* LEFT: HANGING PORTRAIT FRAME */}
          <div className="lg:col-span-5 order-1 flex justify-center lg:items-stretch">
            <div
              ref={portraitDropRef}
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              className="relative w-full max-w-[240px] sm:max-w-[260px] lg:max-w-[270px] pt-6 lg:h-full flex flex-col"
            >
              {/* Top Wall Pin */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-3 h-3 rounded-full bg-[#D8B4FE] border-2 border-[#A855F7] shadow-[0_0_16px_rgba(168,85,247,0.85)]"
              />

              {/* Pivoting Hanging Assembly (Strings + Frame) */}
              <div
                ref={portraitPivotRef}
                style={{ transformOrigin: "50% -28px" }}
                className="relative flex-1 flex flex-col will-change-transform"
              >
                {/* Two Thin Hanging Strings meeting at the top pin */}
                <svg
                  aria-hidden="true"
                  className="absolute -top-7 left-0 w-full h-7 pointer-events-none"
                  viewBox="0 0 340 32"
                  fill="none"
                >
                  <line
                    x1="170"
                    y1="2"
                    x2="68"
                    y2="32"
                    stroke="#C084FC"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  <line
                    x1="170"
                    y1="2"
                    x2="272"
                    y2="32"
                    stroke="#C084FC"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Equal-Height Portrait Frame */}
                <div className="relative flex-1 flex flex-col rounded-3xl overflow-hidden bg-[#0B0715] border border-[#A855F7]/50 shadow-[0_20px_50px_rgba(0,0,0,0.75),0_0_36px_rgba(192,132,252,0.22)]">
                  {/* Lavender Glow Behind Portrait */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none z-10"
                    style={{
                      background:
                        "radial-gradient(ellipse 80% 75% at 50% 40%, rgba(192, 132, 252, 0.2) 0%, rgba(168, 85, 247, 0.08) 50%, transparent 80%)",
                    }}
                  />

                  {/* Original Portrait — fills remaining frame height without cropping face */}
                  <div className="relative aspect-[4/4.2] lg:aspect-auto lg:flex-1 lg:min-h-0 w-full overflow-hidden">
                    <img
                      src={aboutData.portraitImage}
                      alt={`${aboutData.portraitName} — ${aboutData.portraitRole}`}
                      className="w-full h-full object-cover object-top select-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0B0715] to-transparent pointer-events-none"
                    />
                  </div>

                  {/* Bottom Name & Role Caption */}
                  <div className="relative z-20 shrink-0 bg-[#0B0715]/95 border-t border-[#A855F7]/25 px-5 py-2.5 text-center">
                    <p className="font-heading font-extrabold text-base tracking-wider text-[#FFFFFF]">
                      {aboutData.portraitName}
                    </p>
                    <p className="font-mono-tag text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A855F7] mt-0.5">
                      {aboutData.portraitRole}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: BIO CARD */}
          <div className="lg:col-span-7 order-2 relative flex">
            {/* Soft radial Lavender glow behind the bio card */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[40px] pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 45% 50%, rgba(192, 132, 252, 0.16) 0%, transparent 70%)",
                filter: "blur(32px)",
              }}
            />

            <div
              ref={bioCardRef}
              className="relative w-full h-full flex flex-col justify-between gap-3 rounded-3xl bg-[#0B0715]/90 border border-[#A855F7]/35 backdrop-blur-xl p-5 sm:p-6 shadow-[0_0_40px_rgba(192,132,252,0.14)] hover:shadow-[0_0_60px_rgba(168,85,247,0.26)] hover:border-[#C084FC]/55 transition-all duration-500"
            >
              {/* 1. INTRODUCTION */}
              <div
                ref={(el) => {
                  bioLinesRef.current[0] = el;
                }}
              >
                <h3 className="font-heading font-semibold text-lg sm:text-xl text-[#FFFFFF] tracking-tight mb-1.5">
                  A little about{" "}
                  <span className="text-[#C084FC]">who I am.</span>
                </h3>
                <p className="font-body text-xs sm:text-[13.5px] text-[#FFFFFF]/80 leading-relaxed">
                  I&apos;m{" "}
                  <span className="text-[#FFFFFF] font-medium">Abinaya M</span>,
                  a{" "}
                  <span className="text-[#D8B4FE] font-medium">
                    Computer Science Engineering
                  </span>{" "}
                  student at Dr. T. Thimmaiah Institute of Technology. I&apos;m
                  passionate about technology, software development and
                  problem-solving. I enjoy transforming ideas into practical
                  applications and exploring how technology can simplify
                  everyday tasks.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="h-px w-full bg-gradient-to-r from-[#A855F7]/40 via-[#C084FC]/20 to-transparent"
              />

              {/* 2. MY JOURNEY */}
              <div
                ref={(el) => {
                  bioLinesRef.current[1] = el;
                }}
              >
                <h4 className="font-mono-tag text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A855F7] mb-1">
                  MY JOURNEY
                </h4>
                <p className="font-body text-xs sm:text-[13px] text-[#FFFFFF]/75 leading-relaxed">
                  Through academic and personal projects, I&apos;ve been
                  developing my knowledge of programming, web development and
                  database management. I believe in learning by building,
                  experimenting and continuously improving my skills.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="h-px w-full bg-gradient-to-r from-[#A855F7]/40 via-[#C084FC]/20 to-transparent"
              />

              {/* 3. WHAT DEFINES ME */}
              <div
                ref={(el) => {
                  bioLinesRef.current[2] = el;
                }}
              >
                <h4 className="font-mono-tag text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A855F7] mb-2">
                  WHAT DEFINES ME
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Quick Learner",
                    "Problem Solver",
                    "Curious Mind",
                    "Consistent",
                    "Creative Thinker",
                  ].map((trait) => {
                    const idx = pillIndex++;
                    return (
                      <span
                        key={trait}
                        ref={(el) => {
                          pillRefs.current[idx] = el;
                        }}
                        className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#05020D]/85 border border-[#A855F7]/30 text-[#D8B4FE] font-body font-medium text-[11px] tracking-wide hover:border-[#C084FC] hover:text-[#FFFFFF] hover:bg-[#A855F7]/20 hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(168,85,247,0.35)] transition-all duration-200 cursor-default"
                      >
                        {trait}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
