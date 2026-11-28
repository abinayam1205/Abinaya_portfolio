import { motion } from "framer-motion";
import { StarIcon } from "./Icons";

export default function TrophyVisual() {
  return (
    <div className="relative w-full max-w-[380px] flex items-center justify-center p-4">
      {/* Background Soft Purple Radial Light */}
      <div className="absolute inset-0 bg-radial from-purple-600/30 via-violet-900/10 to-transparent blur-3xl pointer-events-none rounded-full" />

      {/* Styled Metallic Purple Trophy Composition */}
      <motion.div
        initial={{ y: 15, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full flex flex-col items-center justify-center select-none"
      >
        {/* Upper Trophy Cup with Handles */}
        <div className="relative w-44 sm:w-52 h-44 sm:h-52 flex items-center justify-center">
          {/* Left Handle */}
          <div className="absolute -left-3 sm:-left-4 top-8 w-12 sm:w-14 h-24 sm:h-28 rounded-full border-4 sm:border-[5px] border-purple-400/70 shadow-[0_0_20px_rgba(168,85,247,0.4)] pointer-events-none" />

          {/* Right Handle */}
          <div className="absolute -right-3 sm:-right-4 top-8 w-12 sm:w-14 h-24 sm:h-28 rounded-full border-4 sm:border-[5px] border-purple-400/70 shadow-[0_0_20px_rgba(168,85,247,0.4)] pointer-events-none" />

          {/* Main Chalice Body */}
          <div className="relative z-10 w-36 sm:w-44 h-36 sm:h-44 rounded-b-[70px] bg-gradient-to-b from-[#7c3aed] via-[#581c87] to-[#2e1065] border-2 sm:border-[3px] border-purple-300/80 shadow-[0_0_35px_rgba(168,85,247,0.5),inset_0_4px_20px_rgba(255,255,255,0.4)] flex items-center justify-center">
            {/* Center Star Medallion */}
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                filter: [
                  "drop-shadow(0 0 8px rgba(253,224,71,0.6))",
                  "drop-shadow(0 0 16px rgba(253,224,71,0.9))",
                  "drop-shadow(0 0 8px rgba(253,224,71,0.6))",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="text-amber-300"
            >
              <StarIcon size={38} />
            </motion.div>
          </div>
        </div>

        {/* Trophy Stem & Neck */}
        <div className="w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-b from-[#4c1d95] to-[#2e1065] border-x-2 border-purple-400/60 shadow-md" />

        {/* Tiered Metallic Base (Pillar) */}
        <div className="w-28 sm:w-36 h-4 sm:h-5 bg-gradient-to-r from-[#3b0764] via-[#6b21a8] to-[#3b0764] rounded-t-md border border-purple-400/60 shadow-lg" />
        <div className="w-36 sm:w-44 h-6 sm:h-7 bg-gradient-to-r from-[#1e0738] via-[#4c1d95] to-[#1e0738] rounded-md border-t border-purple-300/60 shadow-[0_15px_30px_rgba(0,0,0,0.8)] flex items-center justify-center">
          <div className="w-20 sm:w-28 h-1 rounded-full bg-purple-300/40" />
        </div>

        {/* Ambient Purple Floor Glow */}
        <div className="w-48 sm:w-56 h-4 bg-purple-500/25 blur-lg rounded-full mt-1 pointer-events-none" />
      </motion.div>
    </div>
  );
}

