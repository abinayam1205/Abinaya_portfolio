import React from "react";
import type { FeaturedProjectItem } from "../data/portfolioData";

interface ProjectIllustrationProps {
  variant: FeaturedProjectItem["illustration"];
}

export const ProjectIllustration: React.FC<ProjectIllustrationProps> = ({
  variant,
}) => {
  const stroke = "#C084FC";

  switch (variant) {
    case "waves":
      return (
        <svg viewBox="0 0 88 56" fill="none" className="w-20 h-14 opacity-80">
          <path
            d="M4 34 C16 14, 28 14, 40 34 S64 54, 84 22"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M4 42 C18 24, 30 24, 42 42 S66 56, 84 30"
            stroke="#D8B4FE"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="40" cy="34" r="2.5" fill="#A855F7" />
        </svg>
      );

    case "bars":
      return (
        <svg viewBox="0 0 88 56" fill="none" className="w-20 h-14 opacity-80">
          <rect x="10" y="30" width="10" height="18" rx="2" stroke={stroke} strokeWidth="1.5" />
          <rect x="28" y="18" width="10" height="30" rx="2" stroke="#D8B4FE" strokeWidth="1.5" />
          <rect x="46" y="10" width="10" height="38" rx="2" stroke={stroke} strokeWidth="1.5" />
          <rect x="64" y="22" width="10" height="26" rx="2" stroke="#A855F7" strokeWidth="1.5" />
        </svg>
      );

    case "bubbles":
      return (
        <svg viewBox="0 0 88 56" fill="none" className="w-20 h-14 opacity-80">
          <rect x="8" y="8" width="46" height="20" rx="8" stroke={stroke} strokeWidth="1.5" />
          <line x1="16" y1="18" x2="42" y2="18" stroke="#D8B4FE" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="34" y="32" width="46" height="18" rx="8" stroke="#D8B4FE" strokeOpacity="0.8" strokeWidth="1.5" />
          <line x1="42" y1="41" x2="68" y2="41" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "network":
      return (
        <svg viewBox="0 0 88 56" fill="none" className="w-20 h-14 opacity-80">
          <line x1="18" y1="16" x2="46" y2="28" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.3" />
          <line x1="46" y1="28" x2="72" y2="14" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.3" />
          <line x1="46" y1="28" x2="68" y2="44" stroke={stroke} strokeOpacity="0.65" strokeWidth="1.3" />
          <line x1="18" y1="16" x2="22" y2="44" stroke={stroke} strokeOpacity="0.45" strokeWidth="1.3" />
          <circle cx="18" cy="16" r="4" stroke={stroke} strokeWidth="1.5" />
          <circle cx="46" cy="28" r="5" stroke="#D8B4FE" strokeWidth="1.6" />
          <circle cx="72" cy="14" r="3.5" stroke={stroke} strokeWidth="1.5" />
          <circle cx="68" cy="44" r="3.5" stroke={stroke} strokeWidth="1.5" />
          <circle cx="22" cy="44" r="3" stroke="#A855F7" strokeWidth="1.5" />
        </svg>
      );

    case "grid":
    default:
      return (
        <svg viewBox="0 0 88 56" fill="none" className="w-20 h-14 opacity-80">
          <rect x="14" y="8" width="16" height="16" rx="3" stroke={stroke} strokeWidth="1.4" />
          <rect x="36" y="8" width="16" height="16" rx="3" stroke="#D8B4FE" strokeWidth="1.4" />
          <rect x="58" y="8" width="16" height="16" rx="3" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" />
          <rect x="14" y="30" width="16" height="16" rx="3" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" />
          <rect x="36" y="30" width="16" height="16" rx="3" stroke={stroke} strokeWidth="1.4" />
          <rect x="58" y="30" width="16" height="16" rx="3" stroke="#A855F7" strokeWidth="1.4" />
        </svg>
      );
  }
};

export default ProjectIllustration;
