import React from "react";

interface HeroCompositionProps {
  onContactClick?: () => void;
  onExploreClick?: () => void;
}

export const HeroComposition: React.FC<HeroCompositionProps> = ({
  onContactClick,
  onExploreClick,
}) => {
  const handleContact = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onContactClick) {
      onContactClick();
    } else {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else window.location.href = "mailto:abinaya@abinaya.dev";
    }
  };

  const handleExplore = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onExploreClick) {
      onExploreClick();
    } else {
      const el = document.getElementById("projects");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    /*
     * FULL-BLEED HERO — matches reference exactly:
     *  · Portrait fills the right 55–60% of the viewport, anchored to the bottom
     *  · Cinematic purple smoke/flame radiates behind the portrait
     *  · Dark geometrical triangle overlays in the top-left (reference dark wedges)
     *  · Text sits on the left, overlapping the dark wedge area
     *  · No bounding card — open, atmospheric full-screen composition
     */
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{ background: "#05020D" }}
    >

      {/* ================================================================
          PORTRAIT BACKGROUND LAYER — cinematic purple smoke / flame glow
          Exactly mirrors the reference red haze but in purple.
          ================================================================ */}

      {/* Large primary smoke bloom (right 60% of screen) */}
      <div
        className="absolute right-0 top-0 pointer-events-none"
        style={{
          width: "72%",
          height: "100%",
          background:
            "radial-gradient(ellipse 85% 110% at 72% 48%, rgba(168,85,247,0.70) 0%, rgba(124,58,237,0.42) 28%, rgba(88,28,135,0.22) 55%, transparent 80%)",
        }}
      />

      {/* Upper-right wispy haze (the bright flare that tops the portrait head) */}
      <div
        className="absolute right-[2%] top-[-8%] pointer-events-none"
        style={{
          width: "55%",
          height: "75%",
          background:
            "radial-gradient(ellipse 55% 70% at 60% 20%, rgba(216,180,254,0.55) 0%, rgba(192,132,252,0.30) 40%, transparent 72%)",
          filter: "blur(38px)",
        }}
      />

      {/* Floor-rise atmospheric haze (lower glow rising from bottom) */}
      <div
        className="absolute bottom-0 right-0 w-full pointer-events-none"
        style={{
          height: "38%",
          background:
            "linear-gradient(to top, rgba(109,40,217,0.5) 0%, rgba(88,28,135,0.2) 50%, transparent 100%)",
        }}
      />

      {/* Very subtle left-side ambient so the text area isn't pitch-black */}
      <div
        className="absolute left-0 top-0 pointer-events-none"
        style={{
          width: "45%",
          height: "100%",
          background:
            "linear-gradient(to right, rgba(5,2,13,0.98) 0%, rgba(5,2,13,0.88) 50%, transparent 100%)",
        }}
      />

      {/* Blurred atmospheric light spots (depth bokeh orbs) */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          right: "28%",
          top: "18%",
          width: "160px",
          height: "160px",
          background: "radial-gradient(circle, rgba(216,180,254,0.28) 0%, transparent 70%)",
          filter: "blur(32px)",
          zIndex: 1,
        }}
      />
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          right: "8%",
          top: "58%",
          width: "210px",
          height: "210px",
          background: "radial-gradient(circle, rgba(168,85,247,0.32) 0%, transparent 72%)",
          filter: "blur(42px)",
          zIndex: 1,
        }}
      />
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          right: "42%",
          bottom: "14%",
          width: "130px",
          height: "130px",
          background: "radial-gradient(circle, rgba(192,132,252,0.22) 0%, transparent 70%)",
          filter: "blur(28px)",
          zIndex: 1,
        }}
      />

      {/* Subtle diagonal light streaks */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: "16%",
          top: "-10%",
          width: "2px",
          height: "70%",
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(216,180,254,0.28) 45%, rgba(168,85,247,0.18) 65%, transparent 100%)",
          transform: "rotate(-35deg)",
          filter: "blur(1.5px)",
          zIndex: 4,
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          right: "34%",
          top: "15%",
          width: "1.5px",
          height: "55%",
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(192,132,252,0.20) 50%, transparent 100%)",
          transform: "rotate(-35deg)",
          filter: "blur(1px)",
          zIndex: 4,
        }}
      />

      {/* ================================================================
          PORTRAIT IMAGE — full viewport height, right side, bottom-anchored
          Starts at 46% from left so it never overlaps the text column
          ================================================================ */}
      <div
        className="absolute right-0 bottom-0 pointer-events-none"
        style={{
          width: "55%",
          height: "100%",
          zIndex: 2,
        }}
      >
        {/* Inner flame halo — tight glow hugging the portrait subject */}
        <div
          className="absolute pointer-events-none"
          style={{
            inset: "0 5% 0 10%",
            background:
              "radial-gradient(ellipse 72% 85% at 52% 42%, rgba(216,180,254,0.50) 0%, rgba(168,85,247,0.30) 28%, rgba(109,40,217,0.14) 55%, transparent 78%)",
            filter: "blur(22px)",
            zIndex: 1,
          }}
        />

        {/* Portrait — original photo, fills right column, bottom-anchored */}
        <img
          src="/assets/images/abi.png.png"
          alt="Abinaya M — CSE Student & Developer"
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            height: "100%",
            width: "auto",
            maxWidth: "none",
            objectFit: "contain",
            objectPosition: "bottom center",
            zIndex: 3,
            filter:
              "contrast(1.06) brightness(1.02)" +
              " drop-shadow(0 0 60px rgba(168,85,247,0.75))" +
              " drop-shadow(0 0 120px rgba(124,58,237,0.50))" +
              " drop-shadow(-24px 0 70px rgba(216,180,254,0.40))",
            /* Soft 4-edge vignette — blends original photo smoothly into dark purple bg */
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 14%, black 76%, transparent 100%)," +
              "linear-gradient(to right, transparent 0%, black 22%, black 88%, transparent 100%)",
            WebkitMaskComposite: "destination-in",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 14%, black 76%, transparent 100%)," +
              "linear-gradient(to right, transparent 0%, black 22%, black 88%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />

        {/* Top-diagonal dark overlay — the dark left wedge over the portrait top-left,
            exactly like the dark triangle in the reference image */}
        <div
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(5,2,13,0.95) 0%, rgba(5,2,13,0.60) 18%, transparent 42%)",
            zIndex: 4,
          }}
        />
      </div>

      {/* ================================================================
          GEOMETRIC DARK BEVEL PANELS (matches the dark-triangulated panels
          visible in the top of the reference — dark overlays create the
          bevelled/faceted hero container feel without an actual card)
          ================================================================ */}

      {/* Large dark left wedge spanning full height */}
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          width: "55%",
          height: "100%",
          background:
            "linear-gradient(to right, rgba(5,2,13,1) 0%, rgba(5,2,13,0.98) 50%, rgba(5,2,13,0.75) 72%, transparent 100%)",
          zIndex: 5,
        }}
      />

      {/* Top-center dark diagonal band (the slanted shadow across the top) */}
      <div
        className="absolute top-0 left-0 w-full pointer-events-none"
        style={{
          height: "28%",
          background:
            "linear-gradient(170deg, rgba(5,2,13,0.98) 0%, rgba(5,2,13,0.75) 35%, transparent 65%)",
          zIndex: 5,
        }}
      />

      {/* ================================================================
          TEXT CONTENT — positioned left, vertically centred
          ================================================================ */}
      <div
        className="absolute top-0 left-0 h-full flex flex-col items-start justify-center pointer-events-none"
        style={{
          paddingLeft: "clamp(2rem, 5vw, 5rem)",
          paddingRight: "clamp(1rem, 2vw, 2rem)",
          paddingTop: "5rem",    /* clearance below navbar */
          paddingBottom: "3rem",
          width: "46%",          /* hard cap — text never bleeds into portrait */
          maxWidth: "560px",
          zIndex: 20,
        }}
      >
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2.5 mb-6">
          <span
            className="animate-pulse flex-shrink-0"
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "#A855F7",
              boxShadow: "0 0 10px #A855F7, 0 0 20px #A855F7",
            }}
          />
          <span
            className="font-mono-tag font-semibold uppercase"
            style={{
              fontSize: "clamp(0.6rem, 1vw, 0.72rem)",
              letterSpacing: "0.26em",
              color: "#A855F7",
            }}
          >
            CSE STUDENT • ASPIRING SOFTWARE DEVELOPER
          </span>
        </div>

        {/* Main Name — single line, sized to stay clear of portrait */}
        <h1
          className="font-heading font-black text-white"
          style={{
            fontSize: "clamp(2.4rem, 5.2vw, 5.4rem)",
            lineHeight: 0.92,
            letterSpacing: "-0.02em",
            marginBottom: "1.1rem",
            whiteSpace: "nowrap",
            textShadow: "0 4px 60px rgba(0,0,0,0.9), 0 0 80px rgba(168,85,247,0.15)",
          }}
        >
          ABINAYA
        </h1>

        {/* Professional Title */}
        <h2
          className="font-heading font-bold"
          style={{
            fontSize: "clamp(0.9rem, 2vw, 1.4rem)",
            letterSpacing: "0.05em",
            color: "#FFFFFF",
            marginBottom: "1rem",
            textShadow: "0 2px 20px rgba(0,0,0,0.9)",
          }}
        >
          FULL-STACK DEVELOPER{" "}
          <span style={{ color: "#A855F7", fontWeight: 900 }}>/ </span>
          <span style={{ color: "#C084FC" }}>AI BUILDER</span>
        </h2>

        {/* Description */}
        <p
          className="font-body"
          style={{
            fontSize: "clamp(0.78rem, 1.3vw, 0.95rem)",
            color: "#B8AEC7",
            lineHeight: 1.7,
            maxWidth: "460px",
            marginBottom: "2.4rem",
            textShadow: "0 2px 10px rgba(0,0,0,0.8)",
          }}
        >
          Building meaningful digital experiences through creative design,
          intelligent programming and problem-solving.
        </p>

        {/* CTA Buttons — pointer-events re-enabled */}
        <div
          className="flex flex-wrap items-center gap-4"
          style={{ pointerEvents: "auto" }}
        >
          {/* Primary: Explore My Work — dark pill with purple border glow */}
          <button
            type="button"
            onClick={handleExplore}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0.85rem 1.8rem",
              borderRadius: "9999px",
              border: "1.5px solid rgba(168,85,247,0.65)",
              background: "rgba(168,85,247,0.18)",
              color: "#FFFFFF",
              fontFamily: "inherit",
              fontSize: "clamp(0.6rem, 0.9vw, 0.75rem)",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              cursor: "pointer",
              boxShadow: "0 0 28px rgba(168,85,247,0.35), inset 0 0 12px rgba(168,85,247,0.08)",
              transition: "all 0.28s ease",
            }}
            onMouseEnter={(e) => {
              const t = e.currentTarget;
              t.style.background = "rgba(168,85,247,0.32)";
              t.style.borderColor = "rgba(192,132,252,0.9)";
              t.style.boxShadow = "0 0 48px rgba(168,85,247,0.6), inset 0 0 18px rgba(168,85,247,0.15)";
              t.style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              const t = e.currentTarget;
              t.style.background = "rgba(168,85,247,0.18)";
              t.style.borderColor = "rgba(168,85,247,0.65)";
              t.style.boxShadow = "0 0 28px rgba(168,85,247,0.35), inset 0 0 12px rgba(168,85,247,0.08)";
              t.style.transform = "scale(1)";
            }}
          >
            EXPLORE MY WORK
          </button>

          {/* Secondary: Get In Touch — ghost / outlined */}
          <button
            type="button"
            onClick={handleContact}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.85rem 1.8rem",
              borderRadius: "9999px",
              border: "1.5px solid rgba(255,255,255,0.18)",
              background: "rgba(255,255,255,0.04)",
              color: "#B8AEC7",
              fontFamily: "inherit",
              fontSize: "clamp(0.6rem, 0.9vw, 0.75rem)",
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.28s ease",
            }}
            onMouseEnter={(e) => {
              const t = e.currentTarget;
              t.style.borderColor = "rgba(216,180,254,0.5)";
              t.style.background = "rgba(255,255,255,0.08)";
              t.style.color = "#FFFFFF";
              t.style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              const t = e.currentTarget;
              t.style.borderColor = "rgba(255,255,255,0.18)";
              t.style.background = "rgba(255,255,255,0.04)";
              t.style.color = "#B8AEC7";
              t.style.transform = "scale(1)";
            }}
          >
            <span>GET IN TOUCH</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"/>
              <polyline points="7,7 17,7 17,17"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ================================================================
          GEOMETRIC HERO FRAME — thin glowing border with angular corners
          ================================================================ */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "76px",
          left: "20px",
          right: "20px",
          bottom: "20px",
          zIndex: 25,
        }}
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="hero-frame-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D8B4FE" stopOpacity="0.45" />
              <stop offset="35%" stopColor="#A855F7" stopOpacity="0.22" />
              <stop offset="70%" stopColor="#C084FC" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.45" />
            </linearGradient>
            <filter id="hero-frame-glow" x="-5%" y="-5%" width="110%" height="110%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Main chamfered geometric frame */}
          <polygon
            points="22,1 978,1 999,22 999,578 978,599 22,599 1,578 1,22"
            stroke="url(#hero-frame-grad)"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
            filter="url(#hero-frame-glow)"
          />
          {/* Angular corner accent highlights */}
          <polyline
            points="1,48 1,22 22,1 48,1"
            stroke="#D8B4FE"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points="952,1 978,1 999,22 999,48"
            stroke="#C084FC"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points="999,552 999,578 978,599 952,599"
            stroke="#D8B4FE"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points="48,599 22,599 1,578 1,552"
            stroke="#A855F7"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

    </div>
  );
};

export default HeroComposition;
