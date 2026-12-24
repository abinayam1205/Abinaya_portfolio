import React from "react";
import HeroFullShards from "./HeroFullShards";

interface HeroProps {
  onContactClick?: () => void;
  onExploreClick?: () => void;
  children?: React.ReactNode;
}

export const Hero: React.FC<HeroProps> = ({
  onContactClick,
  onExploreClick,
  children,
}) => {
  return (
    <section id="home" className="relative w-full min-h-screen bg-transparent">
      <HeroFullShards
        onContactClick={onContactClick}
        onExploreClick={onExploreClick}
      >
        {children}
      </HeroFullShards>
    </section>
  );
};

export default Hero;
