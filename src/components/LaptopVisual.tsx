import { motion } from "framer-motion";

export default function LaptopVisual() {
  return (
    <div className="relative w-full max-w-[440px] flex items-center justify-center p-4">
      {/* Background Soft Purple Radial Light */}
      <div className="absolute inset-0 bg-radial from-purple-600/25 via-violet-900/10 to-transparent blur-3xl pointer-events-none rounded-full" />

      {/* Isometric/Perspective Styled Laptop Container */}
      <motion.div
        initial={{ rotateY: -15, rotateX: 10 }}
        whileHover={{ rotateY: -8, rotateX: 6, scale: 1.02 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ perspective: 1000, transformStyle: "preserve-3d" }}
        className="relative w-full aspect-[16/12] flex flex-col items-center justify-center select-none"
      >
        {/* Laptop Screen Display (Top Shell) */}
        <div className="relative w-[85%] aspect-[16/10] rounded-t-xl rounded-b-xs bg-[#0e0724] border-2 border-purple-500/40 shadow-[0_0_40px_rgba(168,85,247,0.35)] p-2.5 flex flex-col overflow-hidden">
          {/* Top Webcam Notch / Status Dot */}
          <div className="w-full flex items-center justify-between pb-1.5 border-b border-purple-500/15">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-500/60" />
              <span className="w-2 h-2 rounded-full bg-purple-500/30" />
              <span className="w-2 h-2 rounded-full bg-purple-500/30" />
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          </div>

          {/* Screen Content: Glowing Code Symbol */}
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="absolute inset-0 bg-radial from-purple-500/15 via-transparent to-transparent pointer-events-none" />

            <motion.div
              animate={{
                textShadow: [
                  "0 0 20px rgba(168,85,247,0.8)",
                  "0 0 35px rgba(192,132,252,1)",
                  "0 0 20px rgba(168,85,247,0.8)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="text-5xl sm:text-6xl font-mono-tag font-bold text-purple-300 tracking-wider"
            >
              &lt;/&gt;
            </motion.div>

            <div className="mt-3 text-[11px] font-mono-tag text-purple-300/70 tracking-widest uppercase">
              ABINAYA // DEV
            </div>
          </div>
        </div>

        {/* Laptop Keyboard Base & Trackpad (Bottom Shell) */}
        <div className="relative w-full h-4 sm:h-5 bg-gradient-to-b from-[#1a0c3b] via-[#12072e] to-[#080317] rounded-b-xl border-t border-purple-400/50 shadow-[0_15px_30px_rgba(0,0,0,0.8)] flex items-center justify-center">
          {/* Trackpad Notch */}
          <div className="w-20 h-1 rounded-full bg-purple-500/30" />
        </div>

        {/* Soft Ambient Reflection Below Laptop */}
        <div className="w-3/4 h-3 bg-purple-500/20 blur-md rounded-full mt-1 pointer-events-none" />
      </motion.div>
    </div>
  );
}

