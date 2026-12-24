import React, { useEffect, useState } from "react";

const HERO_ROLES = [
  "Software Engineer",
  "Frontend Developer",
  "Full-Stack Developer.....",
];

interface HeroCompositionProps {
  onContactClick?: () => void;
  onExploreClick?: () => void;
}

export const HeroComposition: React.FC<HeroCompositionProps> = ({
  onExploreClick,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setCharCount(HERO_ROLES[0].length);
      return;
    }

    const currentRole = HERO_ROLES[roleIndex];
    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && charCount === currentRole.length) {
      delay = 1400;
    } else if (isDeleting && charCount === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentRole.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((idx) => (idx + 1) % HERO_ROLES.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex]);

  const typedRole = HERO_ROLES[roleIndex].slice(0, charCount);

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
        {/* Greeting Line */}
        <p
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "clamp(1.15rem, 2.2vw, 1.75rem)",
            letterSpacing: "0.03em",
            color: "#D8B4FE",
            marginBottom: "0.45rem",
            textShadow: "0 2px 24px rgba(168,85,247,0.35)",
          }}
        >
          Hello!, I am
        </p>

        {/* Main Name — single line, sized to stay clear of portrait */}
        <h1
          className="font-heading font-bold text-white"
          style={{
            fontSize: "clamp(2.2rem, 4.6vw, 4.6rem)",
            lineHeight: 0.96,
            letterSpacing: "-0.02em",
            marginBottom: "1rem",
            whiteSpace: "nowrap",
            textShadow: "0 4px 60px rgba(0,0,0,0.9), 0 0 80px rgba(168,85,247,0.22)",
          }}
        >
          ABINAYA M
        </h1>

        {/* Typing Role Subtitle */}
        <h2
          className="font-mono-tag font-medium flex items-center"
          style={{
            fontSize: "clamp(0.95rem, 1.75vw, 1.25rem)",
            letterSpacing: "0.04em",
            color: "#D8B4FE",
            minHeight: "1.8em",
            marginBottom: "0.9rem",
            textShadow: "0 2px 20px rgba(0,0,0,0.9)",
          }}
        >
          <span
            aria-hidden="true"
            style={{ color: "#A855F7", marginRight: "0.5rem", fontWeight: 600 }}
          >
            &gt;_
          </span>
          <span>{typedRole}</span>
          <span
            aria-hidden="true"
            className="inline-block ml-1 animate-pulse"
            style={{
              width: "2px",
              height: "1.1em",
              backgroundColor: "#A855F7",
              boxShadow: "0 0 10px #A855F7",
            }}
          />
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

          {/* Secondary: Resume — ghost / outlined */}
          <a
            href="/assets/Abinaya_M_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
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
              textDecoration: "none",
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
            <span>RESUME</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7,7 17,7 17,17" />
            </svg>
          </a>
        </div>

        {/* Social Links Row below buttons: Original LinkedIn, GitHub & Mail logos */}
        <div
          className="flex items-center gap-4 mt-5"
          style={{ pointerEvents: "auto" }}
        >
          {/* Official LinkedIn Logo */}
          <a
            href="https://www.linkedin.com/in/mabinaya12/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "2.4rem",
              height: "2.4rem",
              borderRadius: "0.65rem",
              background: "rgba(11,7,21,0.55)",
              border: "1px solid rgba(255,255,255,0.12)",
              cursor: "pointer",
              transition: "transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease",
            }}
            onMouseEnter={(e) => {
              const t = e.currentTarget;
              t.style.transform = "translateY(-2px) scale(1.06)";
              t.style.borderColor = "rgba(10,102,194,0.8)";
              t.style.boxShadow = "0 6px 20px rgba(10,102,194,0.4)";
            }}
            onMouseLeave={(e) => {
              const t = e.currentTarget;
              t.style.transform = "translateY(0) scale(1)";
              t.style.borderColor = "rgba(255,255,255,0.12)";
              t.style.boxShadow = "none";
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <rect width="24" height="24" rx="4" fill="#0A66C2" />
              <path
                fill="#FFFFFF"
                d="M7.5 9.5H5v9h2.5v-9zM6.25 5.5a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zM19 13.25c0-2.4-1.28-3.95-3.45-3.95-1.58 0-2.29.87-2.68 1.48V9.5H10.4v9h2.48v-4.7c0-1.24.24-2.44 1.77-2.44 1.51 0 1.53 1.41 1.53 2.52v4.62H19v-5.25z"
              />
            </svg>
          </a>

          {/* Official GitHub Logo */}
          <a
            href="https://github.com/abinayam1205"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "2.4rem",
              height: "2.4rem",
              borderRadius: "0.65rem",
              background: "rgba(11,7,21,0.55)",
              border: "1px solid rgba(255,255,255,0.12)",
              cursor: "pointer",
              transition: "transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease",
            }}
            onMouseEnter={(e) => {
              const t = e.currentTarget;
              t.style.transform = "translateY(-2px) scale(1.06)";
              t.style.borderColor = "rgba(255,255,255,0.55)";
              t.style.boxShadow = "0 6px 20px rgba(255,255,255,0.2)";
            }}
            onMouseLeave={(e) => {
              const t = e.currentTarget;
              t.style.transform = "translateY(0) scale(1)";
              t.style.borderColor = "rgba(255,255,255,0.12)";
              t.style.boxShadow = "none";
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>

          {/* Official Gmail / Mail Logo */}
          <a
            href="mailto:contact@abinaya.dev"
            aria-label="Send Email"
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "2.4rem",
              height: "2.4rem",
              borderRadius: "0.65rem",
              background: "rgba(11,7,21,0.55)",
              border: "1px solid rgba(255,255,255,0.12)",
              cursor: "pointer",
              transition: "transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease",
            }}
            onMouseEnter={(e) => {
              const t = e.currentTarget;
              t.style.transform = "translateY(-2px) scale(1.06)";
              t.style.borderColor = "rgba(234,67,53,0.8)";
              t.style.boxShadow = "0 6px 20px rgba(234,67,53,0.35)";
            }}
            onMouseLeave={(e) => {
              const t = e.currentTarget;
              t.style.transform = "translateY(0) scale(1)";
              t.style.borderColor = "rgba(255,255,255,0.12)";
              t.style.boxShadow = "none";
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M3 6.75V18a1.5 1.5 0 0 0 1.5 1.5H7v-8.2L3 8.3V6.75z" />
              <path fill="#34A853" d="M17 19.5h2.5A1.5 1.5 0 0 0 21 18V6.75V8.3l-4 3v8.2z" />
              <path fill="#FBBC05" d="M17 11.3V19.5V11.3l4-3V6.75a2.25 2.25 0 0 0-3.6-1.8L12 9l5 2.3z" />
              <path fill="#EA4335" d="M7 11.3L12 15l5-3.7V6.75L12 10.5 7 6.75v4.55z" />
              <path fill="#C5221F" d="M3 6.75V8.3l4 3V6.75l-1.4-1.05A2.25 2.25 0 0 0 3 6.75z" />
            </svg>
          </a>
        </div>
      </div>

    </div>
  );
};

export default HeroComposition;
