import { useRef, type ReactNode, type CSSProperties, type MouseEvent } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  variant?: "default" | "strong" | "compact";
  glowColor?: string; // Optional custom spotlight color
}

export default function SpotlightCard({
  children,
  className = "",
  style = {},
  onClick,
  variant = "default",
  glowColor = "rgba(192, 132, 252, 0.8)",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty("--mx", `${x}px`);
    cardRef.current.style.setProperty("--my", `${y}px`);
    cardRef.current.style.setProperty("--spotlight-opacity", "1");
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--spotlight-opacity", "0");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onClick={onClick}
      style={
        {
          "--mx": "50%",
          "--my": "50%",
          "--spotlight-opacity": "0",
          "--spotlight-color": glowColor,
          ...style,
        } as CSSProperties
      }
      className={`spotlight-card relative rounded-2xl overflow-hidden transition-all duration-300 ${
        variant === "compact"
          ? "p-3 sm:p-3.5 !rounded-xl"
          : variant === "strong"
          ? "p-6 sm:p-8"
          : "p-6"
      } ${className}`}
    >
      {/* 1. Dynamic Cursor Spotlight Border Layer */}
      <div
        className="spotlight-border absolute inset-0 rounded-[inherit] pointer-events-none z-10 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* 2. Dynamic Cursor Spotlight Surface Ambient Light */}
      <div
        className="spotlight-surface absolute inset-0 rounded-[inherit] pointer-events-none z-0 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* 3. Subtle Tactile Frosted Noise Overlay */}
      <div
        className="absolute inset-0 rounded-[inherit] opacity-25 pointer-events-none z-0 bg-[radial-gradient(1px_1px_at_20%_30%,rgba(192,132,252,0.3)_50%,transparent_52%)]"
        aria-hidden="true"
      />

      {/* 4. Card Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
