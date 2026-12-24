import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroComposition from "./HeroComposition";

gsap.registerPlugin(ScrollTrigger);

/*
 * SHARD DEFINITIONS — 7 irregular tessellated polygons covering the full viewport.
 *
 * The crack lines from the reference image map to these seams:
 *   - Top crack: diagonally from top-center (~50%, 0%) down and right, meeting ~(72%, 42%)
 *   - Secondary crack: from top-left (~35%, 0%) down through the portrait face to bottom
 *   - Cross crack: horizontal-ish from left ~(0%, 50%) meeting center and crossing right
 *   - Lower branch: from center node splitting toward bottom-left & bottom-right
 *
 * On scroll the shards displace along distinct 2D/3D trajectories.
 * Scroll-up reconstruction is automatic (GSAP scrub reversal).
 */
const SHARDS = [
  // SHARD 1 (LEFT) — Name, title, description, buttons
  {
    id: "s1",
    clip: "polygon(0% 0%, 24% 0%, 40% 62%, 18% 100%, 0% 100%)",
    cutPts: "24,0 40,62 18,100",
    xPct: -14,
    yPct: 4,
    rot: -5,
    sc: 0.97,
  },
  // SHARD 2 (TOP-CENTER) — Upper sky, hair, forehead
  {
    id: "s2",
    clip: "polygon(24% 0%, 78% 0%, 66% 42%, 40% 62%)",
    cutPts: "24,0 40,62 66,42 78,0",
    xPct: -4,
    yPct: -16,
    rot: -6,
    sc: 0.98,
  },
  // SHARD 3 (RIGHT) — Right side of head, shoulder, background
  {
    id: "s3",
    clip: "polygon(78% 0%, 100% 0%, 100% 100%, 84% 100%, 66% 42%)",
    cutPts: "78,0 66,42 84,100",
    xPct: 16,
    yPct: -8,
    rot: 7,
    sc: 0.98,
  },
  // SHARD 4 (BOTTOM-CENTER) — Chin, collar, blazer, lower portrait
  {
    id: "s4",
    clip: "polygon(18% 100%, 40% 62%, 66% 42%, 84% 100%)",
    cutPts: "18,100 40,62 66,42 84,100",
    xPct: 6,
    yPct: 18,
    rot: 5,
    sc: 0.97,
  },
];

interface HeroFullShardsProps {
  onContactClick?: () => void;
  onExploreClick?: () => void;
  children?: React.ReactNode;
}

export const HeroFullShards: React.FC<HeroFullShardsProps> = ({
  onContactClick,
  onExploreClick,
  children,
}) => {
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const shardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bevelRefs = useRef<(SVGSVGElement | null)[]>([]);
  const hairlineRef = useRef<SVGSVGElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pinWrapRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinWrapRef.current,
          start: "top top",
          end: "+=480",
          scrub: 0.35,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (!overlayRef.current) return;
            overlayRef.current.style.pointerEvents =
              self.progress > 0.92 ? "none" : "auto";
          },
        },
      });

      /* 0 → 10%  : fade scroll prompt */
      if (promptRef.current) {
        tl.to(promptRef.current, { opacity: 0, y: 12, duration: 0.1 }, 0);
      }

      /* 0 → 15% : hairline cracks appear ONLY on scroll, then vanish as shards open */
      if (hairlineRef.current) {
        tl.fromTo(
          hairlineRef.current,
          { opacity: 0 },
          { opacity: 0.85, duration: 0.12 },
          0
        ).to(hairlineRef.current, { opacity: 0, duration: 0.22 }, 0.14);
      }

      /* 5% → 70% : neon bevel borders appear as cracks widen, then fade out completely before About settles */
      bevelRefs.current.forEach((el) => {
        if (!el) return;
        tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.22 }, 0.06)
          .to(el, { opacity: 0, duration: 0.22 }, 0.7);
      });

      /* 5% → 90% : shards drift apart along independent trajectories */
      SHARDS.forEach((shard, i) => {
        const el = shardRefs.current[i];
        if (!el) return;
        tl.to(
          el,
          {
            xPercent: shard.xPct,
            yPercent: shard.yPct,
            rotation: shard.rot,
            scale: shard.sc,
            transformOrigin: "center center",
            ease: "power2.inOut",
            duration: 0.85,
          },
          0.05
        );
      });

      /* 72% → 100% : fade entire hero shard overlay out so About is 100% clean with zero cracks */
      if (overlayRef.current) {
        tl.to(overlayRef.current, { opacity: 0, duration: 0.28, ease: "power2.out" }, 0.72);
      }
    }, pinWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pinWrapRef}
      className="relative w-full min-h-screen overflow-hidden"
    >
      {/* About section rendered directly behind the shattering Hero shards */}
      <div className="relative z-10 w-full min-h-screen">
        {children}
      </div>

      {/* Hero Shards Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-20 w-full h-screen overflow-hidden"
      >
      {/* =====================================================================
          7 GEOMETRIC SHARDS — each clips an identical copy of HeroComposition
          ===================================================================== */}
      {SHARDS.map((shard, i) => (
        <div
          key={shard.id}
          ref={(el) => { shardRefs.current[i] = el; }}
          className="absolute inset-0 w-full h-full will-change-transform"
          style={{
            clipPath: shard.clip,
            WebkitClipPath: shard.clip,
            zIndex: 10 + i,
          }}
        >
          {/* Full Hero rendered inside this shard's window */}
          <HeroComposition
            onContactClick={onContactClick}
            onExploreClick={onExploreClick}
          />

          {/* Neon bevel border tracing this shard's seam (hidden at rest) */}
          <svg
            ref={(el) => { bevelRefs.current[i] = el; }}
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ zIndex: 30, opacity: 0 }}
          >
            <defs>
              <linearGradient id={`ng-${shard.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A855F7" stopOpacity="0.85" />
                <stop offset="45%" stopColor="#D8B4FE" stopOpacity="1" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.85" />
              </linearGradient>
              <filter id={`ng-blur-${shard.id}`} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="0.7" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            {/* Glowing outer rim along interior crack edge only */}
            <polyline points={shard.cutPts} fill="none"
              stroke={`url(#ng-${shard.id})`} strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
              filter={`url(#ng-blur-${shard.id})`} />
            {/* Inner specular white highlight */}
            <polyline points={shard.cutPts} fill="none"
              stroke="rgba(255,255,255,0.4)" strokeWidth="0.7"
              vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      ))}

      {/* =====================================================================
          INITIAL STATE: Hidden at rest (opacity: 0) — no cracks before scrolling.
          Flashes briefly on scroll, then vanishes as shards separate.
          ===================================================================== */}
      <svg
        ref={hairlineRef}
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ zIndex: 50, opacity: 0 }}
      >
        <defs>
          <linearGradient id="crack-g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0C8FF" stopOpacity="0" />
            <stop offset="30%" stopColor="#D8B4FE" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#C084FC" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="crack-g2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D8B4FE" stopOpacity="0" />
            <stop offset="40%" stopColor="#C084FC" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#D8B4FE" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
          </linearGradient>
          <filter id="crack-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Crack A — from upper-left across the heading diagonally to node */}
        <line x1="18" y1="22" x2="58" y2="47"
          stroke="url(#crack-g)" strokeWidth="0.7"
          vectorEffect="non-scaling-stroke" filter="url(#crack-glow)" />

        {/* Crack B — from node sweeping across face/neck to right edge */}
        <line x1="58" y1="47" x2="100" y2="40"
          stroke="url(#crack-g2)" strokeWidth="0.7"
          vectorEffect="non-scaling-stroke" filter="url(#crack-glow)" />

        {/* Crack C — from node downward-right toward bottom */}
        <line x1="58" y1="47" x2="80" y2="80"
          stroke="url(#crack-g)" strokeWidth="0.65"
          vectorEffect="non-scaling-stroke" filter="url(#crack-glow)" />
      </svg>

      {/* Scroll Prompt */}
      <div
        ref={promptRef}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none select-none"
        style={{ zIndex: 60 }}
      >
        <span className="font-mono-tag text-[10px] font-semibold text-[#D8B4FE]/75 tracking-[0.28em] uppercase">
          SCROLL TO SHATTER
        </span>
        <div className="w-5 h-8 rounded-full border border-[#A855F7]/45 flex items-start justify-center p-1 bg-[#05020D]/55 backdrop-blur-sm">
          <span className="w-1.5 h-2 rounded-full bg-[#A855F7] shadow-[0_0_8px_#A855F7] animate-bounce" />
        </div>
      </div>
      </div>
    </div>
  );
};

export default HeroFullShards;
