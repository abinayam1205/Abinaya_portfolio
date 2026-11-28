import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { certificationsShowcaseData } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export const CertificationsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);
      gsap.fromTo(
        cards,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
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
      id="certifications"
      aria-label="Certifications"
      className="relative w-full bg-transparent py-24 lg:py-28 overflow-hidden"
    >
      <div className="content-container relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 lg:mb-16">
          <span className="font-mono-tag text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#D8B4FE] mb-3">
            VERIFIED CREDENTIALS
          </span>
          <h2
            className="font-heading font-extrabold uppercase tracking-tight text-[#FFFFFF] leading-none"
            style={{ fontSize: "clamp(2.1rem, 5vw, 3.8rem)" }}
          >
            CERTIFICATIONS.
          </h2>
          <div
            aria-hidden="true"
            className="mt-4 h-[3px] w-14 rounded-full bg-[#A855F7] shadow-[0_0_16px_rgba(168,85,247,0.75)]"
          />
        </div>

        {/* 6 Certification Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsShowcaseData.map((cert, index) => (
            <div
              key={cert.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="group relative rounded-3xl bg-[#0B0715]/75 border border-[#A855F7]/25 backdrop-blur-xl p-6 flex flex-col justify-between shadow-[0_0_28px_rgba(192,132,252,0.1)] hover:border-[#C084FC]/65 hover:shadow-[0_0_44px_rgba(192,132,252,0.24)] hover:-translate-y-1 transition-all duration-300 will-change-transform"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#05020D] border border-[#A855F7]/40 flex items-center justify-center shadow-[0_0_16px_rgba(168,85,247,0.25)] group-hover:border-[#D8B4FE]/65 transition-colors">
                    {cert.fileUrl ? (
                      <ShieldCheck size={20} className="text-[#D8B4FE]" />
                    ) : (
                      <Award size={20} className="text-[#C084FC]" />
                    )}
                  </div>
                  <span className="font-mono-tag text-[10px] uppercase tracking-[0.18em] text-[#A855F7] font-semibold">
                    {cert.provider}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-lg text-[#FFFFFF] leading-snug mb-4">
                  {cert.title}
                </h3>
              </div>

              {cert.fileUrl && (
                <div className="pt-4 border-t border-[#A855F7]/15">
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-heading font-bold text-xs tracking-[0.14em] uppercase text-[#D8B4FE] hover:text-[#FFFFFF] transition-colors"
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
