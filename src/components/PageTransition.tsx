import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 700);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {/* Sliding Blue Wipe / Curtain across the screen */}
      <AnimatePresence mode="wait">
        {isAnimating && (
          <motion.div
            key={location.pathname}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: [0, 1, 1, 0] }}
            exit={{ scaleY: 0 }}
            transition={{
              duration: 0.65,
              times: [0, 0.45, 0.55, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ originY: isAnimating ? 0 : 1 }}
            className="fixed inset-0 z-50 pointer-events-none bg-gradient-to-b from-[#2f6bff] via-[#1d4ed8] to-[#050814]"
          >
            {/* Cyan Leading Laser Edge */}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-[#22d3ee] shadow-[0_0_25px_#22d3ee]" />
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </>
  );
}
