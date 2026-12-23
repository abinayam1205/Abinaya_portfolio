import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, ExternalLink, ShieldCheck } from "lucide-react";
import { certificationsShowcaseData } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export const CertificationsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const glitchRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const plaqueWrapRef = useRef<HTMLDivElement>(null);
  const plaqueRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const plaqueContentRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeCert = certificationsShowcaseData[activeIndex];

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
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
      }

      if (listRef.current) {
        gsap.fromTo(
          listRef.current.children,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }

      if (plaqueWrapRef.current) {
        gsap.fromTo(
          plaqueWrapRef.current,
          { opacity: 0, y: 28, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: plaqueWrapRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Subtle content transition when switching credentials
  useEffect(() => {
    if (!plaqueContentRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      plaqueContentRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" }
    );
  }, [activeIndex]);

  const handlePlaqueMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!plaqueRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(plaqueRef.current, {
      rotateY: nx * 12,
      rotateX: -ny * 10,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });

    if (sheenRef.current) {
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      sheenRef.current.style.opacity = "1";
      sheenRef.current.style.background = `radial-gradient(circle 220px at ${px}% ${py}%, rgba(216, 180, 254, 0.22), rgba(168, 85, 247, 0.08) 45%, transparent 75%)`;
    }
  };

  const handlePlaqueMouseLeave = () => {
    if (!plaqueRef.current) return;
    gsap.to(plaqueRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: "power3.out",
      overwrite: "auto",
    });
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <section
      ref={sectionRef}
      id="certifications"
      aria-label="Certifications"
      className="relative w-full bg-transparent py-20 lg:py-24 overflow-x-clip"
    >
      <div className="content-container relative z-10">
        {/* Centered Header */}
        <div
          ref={headerRef}
          className="flex flex-col items-center text-center mb-12 lg:mb-14"
        >
          <span className="font-mono-tag text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#D8B4FE] mb-3">
            VERIFIED CREDENTIALS
          </span>

          <div className="relative inline-flex items-center justify-center">
            <h2
              className="font-heading font-extrabold uppercase tracking-tight text-[#FFFFFF] leading-none"
              style={{ fontSize: "clamp(2.1rem, 5vw, 3.8rem)" }}
            >
              CERTIFICATIONS.
            </h2>
            <span
              ref={glitchRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center font-heading font-extrabold uppercase tracking-tight leading-none text-[#A855F7] opacity-0"
              style={{
                fontSize: "clamp(2.1rem, 5vw, 3.8rem)",
                textShadow: "-3px 0 #D8B4FE, 3px 0 #C084FC",
              }}
            >
              CERTIFICATIONS.
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-4 h-[3px] w-14 rounded-full bg-[#A855F7] shadow-[0_0_16px_rgba(168,85,247,0.75)]"
          />
        </div>

        {/* Split-Stage Credential Vault */}
        <div className="mx-auto max-w-[1100px] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: Interactive Credential Index (01 - 06) */}
          <div
            ref={listRef}
            className="lg:col-span-6 border-t border-white/12"
            role="tablist"
            aria-label="Select a certification"
          >
            {certificationsShowcaseData.map((cert, index) => {
              const isActive = index === activeIndex;
              const num = String(index + 1).padStart(2, "0");

              return (
                <button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  data-cursor="grow"
                  className={`group relative w-full flex items-center justify-between gap-4 py-4 px-2 border-b border-white/12 text-left transition-all duration-300 cursor-pointer ${
                    isActive ? "opacity-100" : "opacity-60 hover:opacity-95"
                  }`}
                >
                  {/* Active left accent bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1/2 -translate-y-1/2 w-[2px] rounded-full bg-[#A855F7] transition-all duration-300 ${
                      isActive ? "h-7 opacity-100" : "h-0 opacity-0"
                    }`}
                  />

                  <div className="flex items-baseline gap-4 pl-3 min-w-0">
                    <span
                      className={`font-mono-tag text-xs font-semibold shrink-0 transition-colors duration-300 ${
                        isActive ? "text-[#A855F7]" : "text-[#D8B4FE]/60"
                      }`}
                    >
                      {num}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`font-heading font-bold text-base sm:text-lg truncate transition-all duration-300 ${
                          isActive
                            ? "translate-x-1 text-[#FFFFFF]"
                            : "text-[#FFFFFF]/80 group-hover:text-[#FFFFFF]"
                        }`}
                      >
                        {cert.title}
                      </p>
                      <p className="font-mono-tag text-[10px] uppercase tracking-[0.18em] text-[#D8B4FE]/70 mt-0.5">
                        {cert.provider}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className={`shrink-0 transition-all duration-300 ${
                      isActive
                        ? "text-[#D8B4FE] translate-x-0 opacity-100"
                        : "text-[#C084FC]/50 -translate-x-1 opacity-0 group-hover:opacity-70 group-hover:translate-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* RIGHT: 3D Holographic Credential Plaque */}
          <div
            ref={plaqueWrapRef}
            onMouseMove={handlePlaqueMouseMove}
            onMouseLeave={handlePlaqueMouseLeave}
            className="lg:col-span-6 flex justify-center"
            style={{ perspective: "1000px" }}
          >
            <div
              ref={plaqueRef}
              className="relative w-full max-w-[480px] rounded-3xl bg-[#0B0715]/90 border border-[#A855F7]/35 backdrop-blur-xl p-7 sm:p-8 shadow-[0_24px_65px_rgba(5,2,13,0.9),0_0_45px_rgba(168,85,247,0.16)] overflow-hidden will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Dynamic Holographic Foil Sheen */}
              <div
                ref={sheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              />

              {/* Subtle Inner Hairline Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C084FC]/15"
              />

              {/* Plaque Content */}
              <div
                ref={plaqueContentRef}
                className="relative z-10 flex flex-col justify-between min-h-[270px]"
              >
                {/* Top Metadata + Seal */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#A855F7] shadow-[0_0_10px_#A855F7]" />
                    <span className="font-mono-tag text-[10px] uppercase tracking-[0.24em] text-[#D8B4FE]/80">
                      CREDENTIAL // {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="w-11 h-11 rounded-2xl bg-[#05020D] border border-[#A855F7]/45 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.28)]">
                    {activeCert.fileUrl ? (
                      <ShieldCheck size={20} className="text-[#D8B4FE]" />
                    ) : (
                      <Award size={20} className="text-[#C084FC]" />
                    )}
                  </div>
                </div>

                {/* Issuer + Title */}
                <div className="my-auto">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#A855F7]/15 border border-[#A855F7]/30 font-mono-tag text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8B4FE] mb-4">
                    {activeCert.provider}
                  </span>

                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#FFFFFF] leading-tight tracking-tight mb-3">
                    {activeCert.title}
                  </h3>

                  <p className="font-body text-xs sm:text-sm text-[#FFFFFF]/65">
                    Issued to{" "}
                    <span className="text-[#D8B4FE] font-medium">
                      Abinaya M
                    </span>
                  </p>
                </div>

                {/* Footer Action */}
                <div className="pt-5 mt-6 border-t border-[#A855F7]/20 flex items-center justify-between gap-4">
                  <span className="font-mono-tag text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF]/50">
                    {activeCert.fileUrl
                      ? "PDF VERIFIED"
                      : "COMPLETED CREDENTIAL"}
                  </span>

                  {activeCert.fileUrl ? (
                    <a
                      href={activeCert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="grow"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#A855F7] hover:bg-[#9333EA] text-[#FFFFFF] font-heading font-bold text-[11px] uppercase tracking-[0.14em] shadow-[0_0_20px_rgba(168,85,247,0.45)] hover:shadow-[0_0_28px_rgba(168,85,247,0.7)] transition-all duration-300"
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={13} />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono-tag text-[10px] uppercase tracking-[0.18em] text-[#C084FC]/80">
                      <Award size={13} />
                      <span>Verified</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
