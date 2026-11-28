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

      // 4. Bio card slides in from left + text lines stagger + pills pop in
      if (bioCardRef.current) {
        gsap.fromTo(
          bioCardRef.current,
          { x: -48, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bioCardRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      const lines = bioLinesRef.current.filter(Boolean);
      if (lines.length) {
        gsap.fromTo(
          lines,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: bioCardRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      const pills = pillRefs.current.filter(Boolean);
      if (pills.length) {
        gsap.fromTo(
          pills,
          { scale: 0.72, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.055,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: bioCardRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }

      // 5. Portrait frame drops in from above with bounce, then starts idle swing
      if (portraitDropRef.current && portraitPivotRef.current) {
        gsap.fromTo(
          portraitDropRef.current,
          { y: -70, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: "bounce.out",
            scrollTrigger: {
              trigger: portraitDropRef.current,
              start: "top 82%",
              once: true,
            },
            onComplete: () => {
              if (!portraitPivotRef.current) return;
              gsap.set(portraitPivotRef.current, { rotation: -swingAngle });
              idleSwingTween.current = gsap.to(portraitPivotRef.current, {
                rotation: swingAngle,
                duration: 2.8,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
              });
            },
          }
        );
      }

      // 6. Scroll velocity tilt on hanging portrait (reduced on mobile)
      if (!isMobile && portraitPivotRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            if (!portraitPivotRef.current) return;
            const velocity = gsap.utils.clamp(-8, 8, self.getVelocity() / 280);
            gsap.to(portraitPivotRef.current, {
              rotation: velocity,
              duration: 0.45,
              ease: "power2.out",
              overwrite: "auto",
              onComplete: () => {
                idleSwingTween.current?.restart(true);
              },
            });
          },
        });
      }

      // 7. Smooth exit transition when leaving the section
      if (contentWrapRef.current) {
        gsap.to(contentWrapRef.current, {
          scale: 0.96,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "bottom 75%",
            end: "bottom top",
            scrub: true,
          },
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
      className="relative min-h-screen w-full bg-transparent py-16 lg:py-20 overflow-hidden flex flex-col justify-center"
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
          className="flex flex-col items-center text-center mb-8 lg:mb-10"
        >
          <span className="font-mono-tag text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#D8B4FE] mb-4">
            {aboutData.label}
          </span>

          <div className="relative inline-flex items-center justify-center">
            <h2
              className="font-heading font-extrabold uppercase tracking-tight text-[#FFFFFF] leading-none flex items-center gap-3 sm:gap-5"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.75rem)" }}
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
                  fontSize: "clamp(2.5rem, 6vw, 4.75rem)",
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
            className="mt-5 h-[3px] w-16 rounded-full bg-[#A855F7] shadow-[0_0_16px_rgba(168,85,247,0.75)]"
          />
        </div>

        {/* Two-Column Content: Portrait first on mobile, equal-height stretch on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center lg:items-stretch">
          {/* LEFT: BIO CARD (order-2 on mobile, order-1 on desktop) */}
          <div className="lg:col-span-7 order-2 lg:order-1 relative flex">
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
              className="relative w-full h-full flex flex-col justify-between rounded-3xl bg-[#0B0715]/70 border border-[#A855F7]/25 backdrop-blur-xl p-7 sm:p-10 shadow-[0_0_40px_rgba(192,132,252,0.12)] hover:shadow-[0_0_60px_rgba(192,132,252,0.28)] hover:border-[#A855F7]/45 transition-all duration-500"
            >
              {/* Intro Paragraph */}
              <p
                ref={(el) => {
                  bioLinesRef.current[0] = el;
                }}
                className="font-body text-lg sm:text-xl text-[#FFFFFF] leading-relaxed font-medium mb-5"
              >
                {aboutData.introParts.map((part, i) =>
                  part.highlight ? (
                    <span
                      key={i}
                      className="text-[#D8B4FE] font-semibold"
                    >
                      {part.text}
                    </span>
                  ) : (
                    <React.Fragment key={i}>{part.text}</React.Fragment>
                  )
                )}
              </p>

              {/* Secondary Paragraph */}
              <p
                ref={(el) => {
                  bioLinesRef.current[1] = el;
                }}
                className="font-body text-sm sm:text-base text-[#FFFFFF]/75 leading-relaxed mb-8"
              >
                {aboutData.secondaryBio}
              </p>

              {/* TECHNOLOGIES */}
              <div
                ref={(el) => {
                  bioLinesRef.current[2] = el;
                }}
                className="mb-7"
              >
                <h3 className="font-mono-tag text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A855F7] mb-3.5">
                  TECHNOLOGIES
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {aboutData.technologies.map((tech) => {
                    const idx = pillIndex++;
                    return (
                      <span
                        key={tech}
                        ref={(el) => {
                          pillRefs.current[idx] = el;
                        }}
                        className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#05020D] border border-[#A855F7]/50 text-[#FFFFFF] font-body font-bold text-xs tracking-wide hover:bg-[#A855F7] hover:border-[#A855F7] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(168,85,247,0.45)] transition-all duration-200 cursor-default"
                      >
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* AREAS OF FOCUS */}
              <div
                ref={(el) => {
                  bioLinesRef.current[3] = el;
                }}
              >
                <h3 className="font-mono-tag text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A855F7] mb-3.5">
                  AREAS OF FOCUS
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {aboutData.areasOfFocus.map((area) => {
                    const idx = pillIndex++;
                    return (
                      <span
                        key={area}
                        ref={(el) => {
                          pillRefs.current[idx] = el;
                        }}
                        className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#A855F7]/12 border border-[#A855F7]/25 text-[#D8B4FE] font-body font-medium text-xs tracking-wide hover:bg-[#A855F7]/25 hover:border-[#C084FC]/50 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                      >
                        {area}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: HANGING PORTRAIT FRAME (order-1 on mobile, order-2 on desktop) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:items-stretch">
            <div
              ref={portraitDropRef}
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              className="relative w-full max-w-[300px] sm:max-w-[330px] lg:max-w-[340px] pt-8 lg:h-full flex flex-col"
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
                  className="absolute -top-8 left-0 w-full h-8 pointer-events-none"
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
                      className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0B0715] to-transparent pointer-events-none"
                    />
                  </div>

                  {/* Bottom Name & Role Caption */}
                  <div className="relative z-20 shrink-0 bg-[#0B0715]/95 border-t border-[#A855F7]/25 px-5 py-3 text-center">
                    <p className="font-heading font-extrabold text-base sm:text-lg tracking-wider text-[#FFFFFF]">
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
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
