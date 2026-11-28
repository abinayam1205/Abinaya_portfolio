import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface LoaderProps {
  onComplete: () => void;
}

const LINES = [
  [
    { text: "THE", highlight: false },
    { text: "DEVELOPER", highlight: true },
  ],
  [
    { text: "WHO", highlight: false },
    { text: "TURNS", highlight: false },
    { text: "IDEAS", highlight: true },
  ],
  [
    { text: "INTO", highlight: false },
    { text: "SOFTWARE", highlight: true },
  ],
];

// Plays once per visit; skipped on route changes
let hasPlayedThisVisit = false;

export default function Loader({ onComplete }: LoaderProps) {
  const [shouldRender, setShouldRender] = useState(!hasPlayedThisVisit);
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (hasPlayedThisVisit) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const counterObj = { value: 0 };
      const words = wordRefs.current.filter(Boolean);

      const tl = gsap.timeline({
        onComplete: () => {
          hasPlayedThisVisit = true;
          setShouldRender(false);
        },
      });

      // 1. Counter 0% -> 100% with ease-in-out feel (top-left)
      tl.to(
        counterObj,
        {
          value: 100,
          duration: 2.1,
          ease: "power2.inOut",
          onUpdate: () => {
            const rounded = Math.round(counterObj.value);
            if (counterRef.current) {
              counterRef.current.textContent = rounded
                .toString()
                .padStart(2, "0");
            }
            if (progressRef.current) {
              progressRef.current.style.width = `${rounded}%`;
            }
          },
        },
        0
      );

      // 2. Simultaneously reveal centered text word by word across 3 lines
      tl.fromTo(
        words,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.16,
          ease: "power3.out",
        },
        0.25
      );

      // 3. Hold briefly at 100%, then slide upward like a curtain (Power4.easeInOut)
      tl.to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.95,
          ease: "power4.inOut",
          onStart: () => {
            onComplete();
          },
        },
        2.45
      );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (!shouldRender) return null;

  let wordIdx = 0;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[#05020D] p-7 sm:p-12 md:p-16 select-none overflow-hidden"
    >
      {/* Subtle Violet Ambient Lighting (consistent with hero) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 75% 45%, rgba(168, 85, 247, 0.16) 0%, rgba(192, 132, 252, 0.06) 45%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 -bottom-24 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)",
          filter: "blur(48px)",
        }}
      />

      {/* Top-Left Very Large Bold Percentage Counter (0% to 100%) */}
      <div className="relative z-10 flex items-start justify-between">
        <div className="flex items-baseline">
          <span
            ref={counterRef}
            className="font-heading font-extrabold text-7xl sm:text-8xl md:text-[10rem] text-[#FFFFFF] tracking-tighter leading-none tabular-nums"
          >
            00
          </span>
          <span className="font-heading font-bold text-2xl sm:text-4xl text-[#A855F7] ml-2">
            %
          </span>
        </div>

        <span className="hidden sm:inline-flex items-center gap-2 font-mono-tag text-[11px] text-[#D8B4FE] uppercase tracking-[0.22em] pt-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C084FC] animate-ping" />
          INITIALIZING
        </span>
      </div>

      {/* Centered Word-by-Word 3-Line Statement */}
      <div className="relative z-10 flex items-center justify-center flex-1 px-2">
        <h1 className="font-heading font-extrabold text-2xl sm:text-4xl md:text-6xl leading-[1.2] text-center tracking-tight">
          {LINES.map((line, lineIndex) => (
            <span key={lineIndex} className="block">
              {line.map((word) => {
                const currentIdx = wordIdx++;
                return (
                  <span
                    key={`${word.text}-${currentIdx}`}
                    ref={(el) => {
                      wordRefs.current[currentIdx] = el;
                    }}
                    className={`inline-block mx-[0.2em] opacity-0 ${
                      word.highlight
                        ? "text-[#C084FC]"
                        : "text-[#FFFFFF]"
                    }`}
                    style={
                      word.highlight
                        ? {
                            background:
                              "linear-gradient(135deg, #A855F7 0%, #C084FC 55%, #D8B4FE 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            filter: "drop-shadow(0 0 22px rgba(168,85,247,0.55))",
                          }
                        : undefined
                    }
                  >
                    {word.text}
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
      </div>

      {/* Bottom Progress Bar (Violet / Lavender only) */}
      <div className="relative z-10 w-full">
        <div className="w-full h-[2px] bg-[#A855F7]/20 rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full"
            style={{
              width: "0%",
              background:
                "linear-gradient(90deg, #A855F7 0%, #C084FC 60%, #D8B4FE 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
