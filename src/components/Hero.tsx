import React from "react";
import HeroFullShards from "./HeroFullShards";

interface HeroProps {
  onContactClick?: () => void;
  onExploreClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onContactClick,
  onExploreClick,
}) => {
  return (
    <section id="home" className="relative w-full min-h-screen bg-[#05020D]">
      <HeroFullShards
        onContactClick={onContactClick}
        onExploreClick={onExploreClick}
      />
    </section>
  );
};

export default Hero;
